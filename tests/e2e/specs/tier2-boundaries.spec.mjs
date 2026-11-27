import assert from 'node:assert/strict';
import { VERIFIED_CONSTANTS, VIEWPORTS } from '../playwright.config.mjs';
import {
  withPage,
  scrollPageThroughAllSections,
  assertNoHorizontalOverflow,
  assertAllVisibleImagesLoaded,
  auditBoundingBoxOverlaps,
  isSameOriginOrLocalConsoleError,
} from '../lib/assertions.mjs';

export function registerTier2Tests(runner) {
  const tier = 'Tier 2 — Boundary & Corner Cases';

  runner.test(tier, 'Routes & Modals', 'Navigating to /work/edc-aitr or /work/elevara renders single-page portfolio with zero case study view or modal', async ({ browser, baseUrl }) => {
    for (const legacyPath of ['/work/edc-aitr', '/work/elevara']) {
      await withPage(browser, VIEWPORTS.desktop, `${baseUrl}${legacyPath}`, async (page) => {
        const url = page.url();
        assert.ok(url.includes(baseUrl), `Unexpected URL: ${url}`);
        const modalCount = await page.locator('[role="dialog"]').count();
        assert.equal(modalCount, 0, `Expected 0 modal dialogs on ${legacyPath}`);
        for (const id of VERIFIED_CONSTANTS.sectionIds) {
          const count = await page.locator(`section#${id}, #${id}`).count();
          assert.ok(count >= 1, `Missing #${id} section when navigating to ${legacyPath}`);
        }
      });
    }
  });

  runner.test(tier, 'Banned Content', 'Zero banned strings, legacy case studies, unverified contacts, or retired assets in DOM & attributes', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      await scrollPageThroughAllSections(page);
      const html = await page.content();
      const bodyText = await page.locator('body').innerText();
      const combined = `${html}\n${bodyText}`;

      for (const banned of VERIFIED_CONSTANTS.bannedStrings) {
        const idx = combined.toLowerCase().indexOf(banned.toLowerCase());
        assert.equal(
          idx,
          -1,
          `Found banned content/asset "${banned}" in rendered DOM/HTML`
        );
      }

      const fakeLinks = await page.locator('a[href*="linkedin.com"], a[href*="behance.net"]').count();
      assert.equal(fakeLinks, 0, 'Unverified LinkedIn/Behance link found in DOM');
    });
  });

  runner.test(tier, 'Runtime Errors', 'Zero same-origin console.error and zero uncaught pageerror events across load and scroll', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page, { consoleErrors, pageErrors }) => {
      await scrollPageThroughAllSections(page);
      assert.deepEqual(pageErrors, [], `Uncaught pageerrors detected: ${JSON.stringify(pageErrors)}`);
      const localConsoleErrors = consoleErrors.filter((e) =>
        isSameOriginOrLocalConsoleError(e, baseUrl)
      );
      assert.deepEqual(
        localConsoleErrors,
        [],
        `Same-origin console.error detected: ${JSON.stringify(localConsoleErrors)}`
      );
    });
  });

  runner.test(tier, 'Media Integrity', 'Zero broken images (complete && naturalWidth > 0) on desktop (1440x900) and mobile (375x812)', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      await scrollPageThroughAllSections(page);
      await assertAllVisibleImagesLoaded(page, 'Desktop 1440x900');
    });

    await withPage(browser, VIEWPORTS.mobile, baseUrl, async (page) => {
      await scrollPageThroughAllSections(page);
      await assertAllVisibleImagesLoaded(page, 'Mobile 375x812');
    });
  });

  runner.test(tier, 'Responsive Layout', 'Zero horizontal overflow or clipped cards across desktop (1440x900), tablet (768x1024), and mobile (375x812)', async ({ browser, baseUrl }) => {
    for (const [label, viewport] of Object.entries(VIEWPORTS)) {
      await withPage(browser, viewport, baseUrl, async (page) => {
        await scrollPageThroughAllSections(page);
        await assertNoHorizontalOverflow(page, `${label} (${viewport.width}x${viewport.height})`);
        const clipped = await page.evaluate(() => {
          const out = [];
          document.querySelectorAll('section, article').forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.right > window.innerWidth + 2 || r.left < -2) {
              out.push({
                tag: el.tagName,
                section: el.closest('section')?.id || '',
                left: Math.round(r.left),
                right: Math.round(r.right),
                width: Math.round(r.width),
                innerWidth: window.innerWidth,
                preview: el.innerText.slice(0, 48).replace(/\s+/g, ' '),
              });
            }
          });
          return out;
        });
        assert.deepEqual(
          clipped,
          [],
          `${label} (${viewport.width}x${viewport.height}): elements exceed viewport width (clipped by overflow-x): ${JSON.stringify(clipped)}`
        );
      });
    }
  });

  runner.test(tier, 'Layout Geometry', 'Bounding-box overlap audit on nav links and section headings (desktop & mobile)', async ({ browser, baseUrl }) => {
    for (const [label, viewport] of [
      ['Desktop', VIEWPORTS.desktop],
      ['Mobile', VIEWPORTS.mobile],
    ]) {
      await withPage(browser, viewport, baseUrl, async (page) => {
        await scrollPageThroughAllSections(page);

        // 1. Check header visible nav links do not collide with each other
        const navRects = await page.locator('header a').evaluateAll((els) =>
          els
            .map((el) => {
              const r = el.getBoundingClientRect();
              const st = window.getComputedStyle(el);
              return {
                label: `nav:${el.textContent?.trim()}`,
                left: r.left,
                right: r.right,
                top: r.top,
                bottom: r.bottom,
                visible: st.display !== 'none' && st.visibility !== 'hidden' && r.width > 0 && r.height > 0,
              };
            })
            .filter((x) => x.visible)
        );
        const navOverlaps = await auditBoundingBoxOverlaps(navRects);
        assert.deepEqual(navOverlaps, [], `${label}: Header nav link overlap: ${JSON.stringify(navOverlaps)}`);

        // 2. Check primary section headings (h1, h2) do not overlap each other
        const headingRects = await page.locator('main h1, main h2').evaluateAll((els) =>
          els
            .map((el) => {
              const r = el.getBoundingClientRect();
              const st = window.getComputedStyle(el);
              return {
                label: `heading:${el.textContent?.trim().slice(0, 24)}`,
                left: r.left,
                right: r.right,
                top: r.top,
                bottom: r.bottom,
                visible: st.display !== 'none' && st.visibility !== 'hidden' && r.width > 0 && r.height > 0,
              };
            })
            .filter((x) => x.visible)
        );
        const headingOverlaps = await auditBoundingBoxOverlaps(headingRects);
        assert.deepEqual(headingOverlaps, [], `${label}: Section heading overlap: ${JSON.stringify(headingOverlaps)}`);
      });
    }
  });
}
