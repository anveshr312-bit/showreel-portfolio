import { chromium } from 'playwright';
import { BROWSER_CONFIG } from './playwright.config.mjs';
import { startPreviewServer } from './lib/server.mjs';
import { TestRunner } from './lib/runner.mjs';
import { registerTier1Tests } from './specs/tier1-features.spec.mjs';
import { registerTier2Tests } from './specs/tier2-boundaries.spec.mjs';
import { registerTier3Tests } from './specs/tier3-interactions.spec.mjs';
import { registerTier4Tests } from './specs/tier4-journeys.spec.mjs';

function parseCliArgs(argv) {
  const opts = {
    tiers: null,
    filter: null,
    json: false,
  };
  for (const arg of argv) {
    if (arg.startsWith('--tier=')) {
      const nums = arg
        .slice('--tier='.length)
        .split(',')
        .map((n) => n.trim())
        .filter(Boolean);
      const map = {
        '1': 'Tier 1 — Feature Coverage',
        '2': 'Tier 2 — Boundary & Corner Cases',
        '3': 'Tier 3 — Cross-Feature Interactions',
        '4': 'Tier 4 — Real-World User Journeys',
      };
      opts.tiers = new Set(nums.map((n) => map[n] || n));
    } else if (arg.startsWith('--filter=')) {
      opts.filter = arg.slice('--filter='.length);
    } else if (arg === '--json') {
      opts.json = true;
    }
  }
  return opts;
}

async function main() {
  const args = parseCliArgs(process.argv.slice(2));
  const runner = new TestRunner({
    tierFilter: args.tiers,
    nameFilter: args.filter,
  });

  registerTier1Tests(runner);
  registerTier2Tests(runner);
  registerTier3Tests(runner);
  registerTier4Tests(runner);

  let server;
  let browser;
  let exitCode = 1;

  try {
    server = await startPreviewServer();
    console.log(`[e2e] Preview server ready at ${server.baseUrl}`);

    browser = await chromium.launch({
      headless: BROWSER_CONFIG.headless,
    });

    const summary = await runner.run({
      browser,
      baseUrl: server.baseUrl,
    });

    console.log('\n========================================');
    console.log(
      `E2E SUMMARY: ${summary.passed}/${summary.total} passed, ${summary.failed} failed`
    );
    console.log('========================================');

    if (args.json) {
      console.log(JSON.stringify(summary, null, 2));
    }

    exitCode = summary.failed === 0 && summary.total > 0 ? 0 : 1;
  } catch (err) {
    console.error('[e2e] Fatal runner error:', err);
    exitCode = 1;
  } finally {
    if (browser) {
      await browser.close().catch(() => {});
    }
    if (server) {
      await server.stop().catch(() => {});
    }
  }

  process.exit(exitCode);
}

main();
