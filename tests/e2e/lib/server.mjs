import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { PROJECT_ROOT, SERVER_CONFIG } from '../playwright.config.mjs';

function checkPortAvailable(host, port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.unref();
    server.on('error', () => resolve(false));
    server.listen({ host, port }, () => {
      server.close(() => resolve(true));
    });
  });
}

async function findAvailablePort(host, preferredPort) {
  for (let offset = 0; offset < 25; offset += 1) {
    const candidate = preferredPort + offset;
    if (await checkPortAvailable(host, candidate)) {
      return candidate;
    }
  }
  throw new Error(`No available port found near ${preferredPort}`);
}

async function waitForHttpReady(url, timeoutMs, childRef) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (childRef.exited) {
      throw new Error(
        `Preview server exited prematurely (code=${childRef.exitCode}). Output:\n${childRef.logs.join('')}`
      );
    }
    try {
      const res = await fetch(url);
      if (res.ok) {
        return;
      }
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(
    `Timed out waiting ${timeoutMs}ms for preview server at ${url}. Output:\n${childRef.logs.join('')}`
  );
}

export async function startPreviewServer() {
  const externalUrl = process.env.E2E_BASE_URL;
  if (externalUrl) {
    return {
      baseUrl: externalUrl.replace(/\/$/, ''),
      stop: async () => {},
    };
  }

  const distIndex = path.join(PROJECT_ROOT, 'dist', 'index.html');
  if (!fs.existsSync(distIndex)) {
    throw new Error(
      `Missing production build at ${distIndex}. Run "npm run build" before running E2E tests.`
    );
  }

  const viteBin = path.join(PROJECT_ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
  if (!fs.existsSync(viteBin)) {
    throw new Error(`Vite binary not found at ${viteBin}`);
  }

  const host = SERVER_CONFIG.host;
  const port = await findAvailablePort(host, SERVER_CONFIG.preferredPort);
  const baseUrl = `http://${host}:${port}`;

  const logs = [];
  const child = spawn(
    process.execPath,
    [viteBin, 'preview', '--host', host, '--port', String(port), '--strictPort', '--bypass-lock'],
    {
      cwd: PROJECT_ROOT,
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    }
  );

  const childRef = { exited: false, exitCode: null, logs };
  child.stdout?.on('data', (chunk) => logs.push(chunk.toString()));
  child.stderr?.on('data', (chunk) => logs.push(chunk.toString()));
  child.on('exit', (code) => {
    childRef.exited = true;
    childRef.exitCode = code;
  });

  const stop = async () => {
    if (childRef.exited || !child.pid) return;
    if (process.platform === 'win32') {
      try {
        execSync(`taskkill /PID ${child.pid} /T /F`, { stdio: 'ignore' });
      } catch {
        try {
          child.kill('SIGTERM');
        } catch {
          // ignore
        }
      }
    } else {
      child.kill('SIGTERM');
    }
  };

  try {
    await waitForHttpReady(baseUrl, SERVER_CONFIG.startupTimeoutMs, childRef);
  } catch (err) {
    await stop();
    throw err;
  }

  return { baseUrl, stop };
}
