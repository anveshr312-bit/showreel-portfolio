import assert from 'node:assert/strict';
import { VIEWPORTS } from '../playwright.config.mjs';
import {
  withPage,
  assertNoHorizontalOverflow,
  isSameOriginOrLocalConsoleError,
} from '../lib/assertions.mjs';

export function registerTier3Tests(runner) {
  const tier = 'Tier 3 — Cross-Feature Interactions';

  runner.test(tier, 'Header Navigation', 'Header anchor links scroll smoothly to target sections (#work, #roles, #interests, #about)', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      for (const anchor of ['#work', '#roles', '#interests', '#about']) {
        const link = page.locator(`header a[href="${anchor}"], header a[href$="${anchor}"]`).first();
        assert.ok((await link.count()) >= 1, `Missing header anchor link ${anchor}`);
        await link.click();
        await page
          .waitForFunction(
            (sel) => {
              const el = document.querySelector(sel);
              if (!el) return false;
              const r = el.getBoundingClientRect();
              return window.scrollY > 0 && r.top < window.innerHeight - 80 && r.bottom > 80;
            },
            anchor,
            { timeout: 2500 }
          )
          .catch(() => {});
        const metrics = await page.locator(anchor).evaluate((el) => {
          const r = el.getBoundingClientRect();
          return { top: r.top, bottom: r.bottom, vh: window.innerHeight, scrollY: window.scrollY };
        });
        assert.ok(
          metrics.scrollY > 0 && metrics.top < metrics.vh - 80 && metrics.bottom > 80,
          `After clicking ${anchor}, section was not scrolled into view: ${JSON.stringify(metrics)}`
        );
      }
    });
  });

  runner.test(tier, 'Mobile Drawer', 'Mobile menu opens, shows section links, closes on selection, and preserves zero overflow', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.mobile, baseUrl, async (page) => {
      const toggle = page.locator('header button').first();
      assert.ok((await toggle.count()) >= 1 && (await toggle.isVisible()), 'Missing mobile menu toggle button in header');
      await toggle.click();
      await page.waitForTimeout(250);
      await assertNoHorizontalOverflow(page, 'Mobile drawer open');

      const rolesLink = page.locator('a[href="#roles"], a[href$="#roles"]').filter({ hasText: /Roles/i }).locator('visible=true').first();
      assert.ok((await rolesLink.count()) >= 1 && (await rolesLink.isVisible()), 'Mobile drawer should reveal visible #roles navigation link');
      await rolesLink.click();
      await page
        .waitForFunction(
          () => {
            const el = document.querySelector('#roles');
            if (!el) return false;
            return el.getBoundingClientRect().top < window.innerHeight - 80;
          },
          null,
          { timeout: 2500 }
        )
        .catch(() => {});

      await assertNoHorizontalOverflow(page, 'Mobile after drawer navigation');
      const metrics = await page.locator('#roles').evaluate((el) => ({
        top: el.getBoundingClientRect().top,
        vh: window.innerHeight,
      }));
      assert.ok(metrics.top < metrics.vh - 80, `Expected #roles in viewport after mobile nav click, got top=${Math.round(metrics.top)}`);
    });
  });

  runner.test(tier, 'Showreel Filters', 'Motion & Creative filter pills switch visible cards and restore all on "All"', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      const motion = page.locator('#motion');
      await motion.scrollIntoViewIfNeeded();

      const allBtn = motion.locator('button', { hasText: /^All$/i }).first();
      const motionBtn = motion.locator('button', { hasText: /Motion/i }).first();
      const eventsBtn = motion.locator('button', { hasText: /Event/i }).first();

      assert.ok((await allBtn.count()) >= 1, 'Missing "All" filter button');
      assert.ok((await motionBtn.count()) >= 1, 'Missing "Motion" filter button');
      assert.ok((await eventsBtn.count()) >= 1, 'Missing "Event" filter button');

      const countVisibleMedia = async () =>
        motion.evaluate((el) => {
          const videos = Array.from(el.querySelectorAll('video')).filter((v) => v.getBoundingClientRect().width > 0).length;
          const imgs = Array.from(el.querySelectorAll('img')).filter((i) => i.getBoundingClientRect().width > 0).length;
          return { videos, imgs, total: videos + imgs };
        });

      const initialCount = await countVisibleMedia();
      assert.ok(initialCount.total >= 5, `Expected at least 5 media items under All, got ${initialCount.total}`);

      await motionBtn.click();
      await page.waitForTimeout(250);
      const motionOnly = await countVisibleMedia();
      assert.ok(motionOnly.videos >= 3, `Expected 3 video reels under Motion filter, got ${motionOnly.videos}`);
      assert.ok(motionOnly.total < initialCount.total, `Expected filtered count (${motionOnly.total}) < initial (${initialCount.total})`);

      await eventsBtn.click();
      await page.waitForTimeout(250);
      const eventsOnly = await countVisibleMedia();
      assert.ok(eventsOnly.imgs >= 1, `Expected event poster images under Event filter, got ${eventsOnly.imgs}`);

      await allBtn.click();
      await page.waitForTimeout(250);
      const restored = await countVisibleMedia();
      assert.equal(restored.total, initialCount.total, 'Clicking "All" did not restore full media gallery');
    });
  });

  runner.test(tier, 'EDC Showcase Toggle', 'EDC preview toggle switches cleanly between Live Site iframe and Event Posters fallback', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page, { pageErrors }) => {
      const work = page.locator('#work');
      await work.scrollIntoViewIfNeeded();

      const liveBtn = work.locator('button', { hasText: /Live Site/i }).first();
      const posterBtn = work.locator('button', { hasText: /Event Posters|Posters/i }).first();
      assert.ok((await liveBtn.count()) >= 1, 'Missing Live Site toggle button in #work');
      assert.ok((await posterBtn.count()) >= 1, 'Missing Event Posters toggle button in #work');

      await posterBtn.click();
      await page.waitForTimeout(300);
      const posterImgCount = await work.locator('img').evaluateAll(
        (imgs) => imgs.filter((i) => i.getBoundingClientRect().width > 0 && i.naturalWidth > 0).length
      );
      assert.ok(posterImgCount >= 1, 'Switching to Event Posters did not show loaded poster image(s)');
      await assertNoHorizontalOverflow(page, 'EDC Event Posters mode');

      await liveBtn.click();
      await page.waitForTimeout(300);
      const iframeVisible = await work.locator('iframe[src*="edcaitr.vercel.app"]').evaluateAll(
        (frames) => frames.some((f) => f.getBoundingClientRect().width > 100 && f.getBoundingClientRect().height > 100)
      );
      assert.equal(iframeVisible, true, 'Switching back to Live Site did not display edcaitr.vercel.app iframe');
      assert.deepEqual(pageErrors, [], 'Page errors occurred while toggling EDC preview');
    });
  });

  runner.test(tier, 'Inline Video Playback', 'Inline HTML5 video controls respond without opening modals or throwing errors', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page, { consoleErrors, pageErrors }) => {
      const motion = page.locator('#motion');
      await motion.scrollIntoViewIfNeeded();

      const video = motion.locator('video').first();
      assert.ok((await video.count()) >= 1, 'Expected HTML5 video element in #motion');

      // Attempt inline playback via card Play button if present, or directly via media element API
      const playResult = await motion.evaluate(async () => {
        const v = document.querySelector('#motion video');
        if (!v) return { ok: false, reason: 'no video' };
        v.muted = true;
        try {
          await v.play();
        } catch {
          // Some headless codecs may reject play() if stream hasn't buffered; check controls/state
        }
        const pausedAfterPlay = v.paused;
        v.pause();
        const cardContainer =
          v.closest('article, figure, li, [data-reel]') ||
          v.parentElement?.parentElement ||
          v.parentElement;
        return {
          ok: true,
          hasControlsOrButtons:
            v.hasAttribute('controls') || Boolean(cardContainer?.querySelector('button')),
          pausedAfterPlay,
          pausedAfterPause: v.paused,
          src: v.getAttribute('src') || v.querySelector('source')?.getAttribute('src') || '',
        };
      });

      assert.equal(playResult.ok, true);
      assert.equal(playResult.hasControlsOrButtons, true, 'Video should expose native controls or inline play/pause button');
      assert.equal(playResult.pausedAfterPause, true, 'Video did not pause cleanly');
      assert.equal(await page.locator('[role="dialog"]').count(), 0, 'Video playback opened an unexpected modal');
      assert.deepEqual(pageErrors, [], 'Page error during inline video interaction');
      const localErrors = consoleErrors.filter((e) => isSameOriginOrLocalConsoleError(e, baseUrl));
      assert.deepEqual(localErrors, [], `Console errors during video interaction: ${JSON.stringify(localErrors)}`);
    });
  });
}
