import assert from 'node:assert/strict';
import { BROWSER_CONFIG } from '../playwright.config.mjs';

export async function withPage(browser, viewport, baseUrl, fn, options = {}) {
  const context = await browser.newContext({
    viewport,
    reducedMotion: options.reducedMotion || 'no-preference',
  });
  const page = await context.newPage();
  page.setDefaultTimeout(BROWSER_CONFIG.actionTimeoutMs);
  page.setDefaultNavigationTimeout(BROWSER_CONFIG.navigationTimeoutMs);

  const consoleErrors = [];
  const pageErrors = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const location = msg.location()?.url || '';
      consoleErrors.push({ text: msg.text(), location });
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err instanceof Error ? err.message : String(err));
  });

  try {
    const targetUrl = options.path ? `${baseUrl}${options.path}` : baseUrl;
    await page.goto(targetUrl, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#root > *', { timeout: 10000 }).catch(() => {});
    await page.evaluate(() => document.fonts?.ready).catch(() => {});
    await page.waitForTimeout(300);
    return await fn(page, { consoleErrors, pageErrors });
  } finally {
    await context.close();
  }
}

export async function scrollPageThroughAllSections(page) {
  await page.evaluate(async () => {
    const totalHeight = document.body.scrollHeight;
    const step = Math.max(300, Math.floor(window.innerHeight * 0.7));
    for (let y = 0; y <= totalHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(350);
}

export async function assertNoHorizontalOverflow(page, label) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  assert.ok(
    metrics.scrollWidth <= metrics.innerWidth,
    `${label}: horizontal overflow detected (scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth})`
  );
}

export async function assertAllVisibleImagesLoaded(page, label) {
  const count = await page.locator('img').count();
  assert.ok(count > 0, `${label}: expected at least 1 <img> element`);

  for (let i = 0; i < count; i += 1) {
    const img = page.locator('img').nth(i);
    const initial = await img.evaluate((el) => ({
      complete: el.complete,
      naturalWidth: el.naturalWidth,
      src: el.getAttribute('src') || '',
    }));
    if (!initial.complete || initial.naturalWidth === 0) {
      await img.scrollIntoViewIfNeeded().catch(() => {});
      await page
        .waitForFunction(
          (idx) => {
            const el = document.querySelectorAll('img')[idx];
            return Boolean(el && el.complete && el.naturalWidth > 0);
          },
          i,
          { timeout: 4000 }
        )
        .catch(() => {});
    }
  }

  const imgReport = await page.evaluate(() =>
    Array.from(document.querySelectorAll('img')).map((img) => {
      const rect = img.getBoundingClientRect();
      const style = window.getComputedStyle(img);
      return {
        src: img.getAttribute('src') || '',
        complete: img.complete,
        naturalWidth: img.naturalWidth,
        visible:
          style.display !== 'none' &&
          style.visibility !== 'hidden' &&
          rect.width > 0 &&
          rect.height > 0,
      };
    })
  );

  const broken = imgReport.filter(
    (img) => !img.complete || img.naturalWidth === 0
  );
  assert.equal(
    broken.length,
    0,
    `${label}: broken images found: ${JSON.stringify(broken)}`
  );
}

export async function auditBoundingBoxOverlaps(elements) {
  const collisions = [];
  for (let i = 0; i < elements.length; i += 1) {
    for (let j = i + 1; j < elements.length; j += 1) {
      const a = elements[i];
      const b = elements[j];
      const xOverlap = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const yOverlap = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (xOverlap > 2 && yOverlap > 2) {
        collisions.push({
          a: a.label,
          b: b.label,
          xOverlap: Math.round(xOverlap),
          yOverlap: Math.round(yOverlap),
        });
      }
    }
  }
  return collisions;
}

export function isSameOriginOrLocalConsoleError(errObj, baseUrl) {
  const loc = errObj.location || '';
  if (!loc) return true;
  if (loc.startsWith(baseUrl)) return true;
  // External third-party iframe (e.g. edcaitr.vercel.app) may fail in offline/firewalled runners
  return false;
}
