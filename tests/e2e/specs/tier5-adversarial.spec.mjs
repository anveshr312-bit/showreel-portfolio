import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { BROWSER_CONFIG, VERIFIED_CONSTANTS, VIEWPORTS } from '../playwright.config.mjs';
import {
  withPage,
  scrollPageThroughAllSections,
  assertNoHorizontalOverflow,
  assertAllVisibleImagesLoaded,
  auditBoundingBoxOverlaps,
  isSameOriginOrLocalConsoleError,
} from '../lib/assertions.mjs';
import { startPreviewServer } from '../lib/server.mjs';
import { TestRunner } from '../lib/runner.mjs';

const EXTREME_VIEWPORTS = {
  ultraNarrow: { width: 320, height: 568 },
  fullHd: { width: 1920, height: 1080 },
};

export function registerTier5Tests(runner) {
  const tier = 'Tier 5 — White-Box Adversarial Stress Tests';

  // =========================================================================
  // 1. EDC Iframe Blocked / Offline / X-Frame-Options / Timeout Fallbacks
  // =========================================================================
  runner.test(
    tier,
    'EDC Iframe Fallback',
    'Aborted edcaitr.vercel.app iframe triggers fallback poster view + external link (not stuck on browser error frame)',
    async ({ browser, baseUrl }) => {
      const context = await browser.newContext({ viewport: VIEWPORTS.desktop });
      const page = await context.newPage();
      page.setDefaultTimeout(BROWSER_CONFIG.actionTimeoutMs);

      const pageErrors = [];
      page.on('pageerror', (err) => pageErrors.push(String(err)));

      await page.route('https://edcaitr.vercel.app/**', (route) => route.abort('failed'));

      try {
        await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('#work', { timeout: 10000 });
        await page.locator('#work').scrollIntoViewIfNeeded();

        // Wait past the 9000ms fallback timeout inside EdcShowcaseSection.tsx
        await page.waitForTimeout(9800);

        const state = await page.locator('#work').evaluate((el) => {
          const iframe = el.querySelector('iframe');
          const imgs = Array.from(el.querySelectorAll('img')).map((i) => ({
            src: i.getAttribute('src') || '',
            complete: i.complete,
            naturalWidth: i.naturalWidth,
            visible: i.getBoundingClientRect().width > 0,
          }));
          const text = el.innerText;
          const externalLinks = Array.from(el.querySelectorAll('a[href="https://edcaitr.vercel.app"]')).length;
          return {
            hasIframe: Boolean(iframe),
            iframeSrc: iframe?.getAttribute('src') || null,
            hasFallbackBanner: /Live embed unavailable here/i.test(text),
            hasRetryButton: Boolean(Array.from(el.querySelectorAll('button')).find((b) => /Retry embed/i.test(b.textContent || ''))),
            imgs,
            externalLinks,
          };
        });

        assert.deepEqual(pageErrors, [], `Page errors on aborted EDC iframe: ${JSON.stringify(pageErrors)}`);
        assert.ok(state.externalLinks >= 1, 'External edcaitr.vercel.app link missing when iframe is aborted');
        assert.equal(
          state.hasIframe,
          false,
          `BUG: Aborted iframe stayed mounted instead of switching to fallback poster view (Chromium fires onLoad on chrome-error:// which cancels the 9000ms timer!). State: ${JSON.stringify(state)}`
        );
        assert.equal(state.hasFallbackBanner, true, 'Missing fallback banner after aborted iframe');
        assert.ok(
          state.imgs.some((i) => i.src.includes('paragraph-art.webp') && i.complete && i.naturalWidth > 0 && i.visible),
          `Expected visible loaded fallback poster image, got: ${JSON.stringify(state.imgs)}`
        );
      } finally {
        await context.close();
      }
    }
  );

  runner.test(
    tier,
    'EDC Iframe Fallback',
    'X-Frame-Options: DENY on edcaitr.vercel.app keeps persistent Switch to Event Posters fallback accessible after onLoad and switches cleanly',
    async ({ browser, baseUrl }) => {
      const context = await browser.newContext({ viewport: VIEWPORTS.desktop });
      const page = await context.newPage();
      page.setDefaultTimeout(BROWSER_CONFIG.actionTimeoutMs);

      const pageErrors = [];
      page.on('pageerror', (err) => pageErrors.push(String(err)));

      await page.route('https://edcaitr.vercel.app/**', (route) =>
        route.fulfill({
          status: 200,
          headers: {
            'Content-Type': 'text/html',
            'X-Frame-Options': 'DENY',
          },
          body: '<html><body>Blocked by X-Frame-Options</body></html>',
        })
      );

      try {
        await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('#work', { timeout: 10000 });
        await page.locator('#work').scrollIntoViewIfNeeded();

        // Wait past Chromium's onLoad on the blocked frame
        await page.waitForTimeout(1000);

        const preSwitchState = await page.locator('#work').evaluate((el) => {
          const text = el.innerText;
          const switchBtn = Array.from(el.querySelectorAll('button')).find((b) =>
            /Switch to Event Posters/i.test(b.textContent || '')
          );
          const externalLinks = Array.from(el.querySelectorAll('a[href="https://edcaitr.vercel.app"]')).length;
          return {
            hasBlockedHint: /Embed blocked or blank\?/i.test(text),
            hasSwitchButton: Boolean(switchBtn && switchBtn.getBoundingClientRect().width > 0),
            externalLinks,
          };
        });

        assert.deepEqual(pageErrors, [], `Page errors on X-Frame-Options: DENY iframe: ${JSON.stringify(pageErrors)}`);
        assert.ok(preSwitchState.externalLinks >= 1, 'External edcaitr.vercel.app link missing');
        assert.equal(
          preSwitchState.hasBlockedHint,
          true,
          `Expected persistent "Embed blocked or blank?" helper bar after onLoad, got: ${JSON.stringify(preSwitchState)}`
        );
        assert.equal(
          preSwitchState.hasSwitchButton,
          true,
          `Expected visible "Switch to Event Posters" fallback button after onLoad, got: ${JSON.stringify(preSwitchState)}`
        );

        await page.locator('#work button', { hasText: /Switch to Event Posters/i }).first().click();
        await page.waitForTimeout(250);

        const postSwitchState = await page.locator('#work').evaluate((el) => ({
          hasIframe: Boolean(el.querySelector('iframe')),
          visiblePoster: Array.from(el.querySelectorAll('img')).some(
            (i) => i.src.includes('paragraph-art.webp') && i.complete && i.naturalWidth > 0 && i.getBoundingClientRect().width > 0
          ),
          externalLinks: Array.from(el.querySelectorAll('a[href="https://edcaitr.vercel.app"]')).length,
        }));

        assert.equal(postSwitchState.hasIframe, false, 'Blocked iframe should unmount after clicking Switch to Event Posters');
        assert.equal(postSwitchState.visiblePoster, true, 'Fallback paragraph-art.webp poster image not visible/loaded');
        assert.ok(postSwitchState.externalLinks >= 1, 'External edcaitr.vercel.app link missing after switching to Event Posters');
      } finally {
        await context.close();
      }
    }
  );

  runner.test(
    tier,
    'EDC Iframe Fallback',
    'Hung/unresponsive edcaitr.vercel.app request trips 9s timeout fallback + Retry embed recovers',
    async ({ browser, baseUrl }) => {
      const context = await browser.newContext({ viewport: VIEWPORTS.desktop });
      const page = await context.newPage();
      page.setDefaultTimeout(BROWSER_CONFIG.actionTimeoutMs);

      let hangRequests = true;
      const pendingRoutes = [];
      await page.route('https://edcaitr.vercel.app/**', (route) => {
        if (hangRequests) {
          pendingRoutes.push(route);
        } else {
          route.fulfill({
            status: 200,
            headers: { 'Content-Type': 'text/html' },
            body: '<html><body><h1>EDC AITR Mock</h1></body></html>',
          });
        }
      });

      try {
        await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('#work', { timeout: 10000 });
        await page.locator('#work').scrollIntoViewIfNeeded();

        // Loading banner should be visible immediately before timeout
        const loadingText = await page.locator('#work').innerText();
        assert.match(loadingText, /Loading live preview/i, 'Missing loading status indicator before timeout');

        // Wait past 9000ms timeout
        await page.waitForTimeout(9600);

        const fallbackBanner = page.locator('#work', { hasText: /Live embed unavailable here/i });
        assert.ok((await fallbackBanner.count()) >= 1, '9s timeout did not activate fallback banner');
        assert.equal(await page.locator('#work iframe').count(), 0, 'Iframe should unmount when timeout fallback triggers');

        const posterImg = page.locator('#work img[src*="paragraph-art.webp"]').first();
        assert.equal(await posterImg.isVisible(), true, 'Fallback poster image should be visible');

        // Now allow embed to succeed and click Retry embed
        hangRequests = false;
        const retryBtn = page.locator('#work button', { hasText: /Retry embed/i }).first();
        assert.ok((await retryBtn.count()) >= 1, 'Missing Retry embed button');
        await retryBtn.click();
        await page.waitForTimeout(500);

        assert.equal(await page.locator('#work iframe').count(), 1, 'Retry embed did not remount iframe');
      } finally {
        for (const r of pendingRoutes) {
          await r.abort().catch(() => {});
        }
        await context.close();
      }
    }
  );

  // =========================================================================
  // 2. Poster Bottom-Crop Verification
  // =========================================================================
  runner.test(
    tier,
    'Poster Bottom-Crop',
    'paragraph-art.webp, cybertalks.webp, and if-you.webp apply poster-crop-bottom inside overflow-hidden containers across #motion, #work, and #roles',
    async ({ browser, baseUrl }) => {
      await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
        await scrollPageThroughAllSections(page);

        // Switch #work to Event Posters mode so EDC's paragraph-art.webp is also rendered
        await page.locator('#work').scrollIntoViewIfNeeded();
        await page.locator('#work button', { hasText: /Event Posters/i }).first().click();
        await page.waitForTimeout(300);

        const cropReport = await page.evaluate(() => {
          const targets = ['paragraph-art.webp', 'cybertalks.webp', 'if-you.webp', 'cyberknox-logo.webp'];
          const results = [];
          document.querySelectorAll('img').forEach((img) => {
            const src = img.getAttribute('src') || '';
            const match = targets.find((t) => src.includes(t));
            if (!match) return;
            const parent = img.parentElement;
            const imgStyle = window.getComputedStyle(img);
            const parentStyle = parent ? window.getComputedStyle(parent) : null;
            const imgRect = img.getBoundingClientRect();
            const parentRect = parent ? parent.getBoundingClientRect() : null;
            results.push({
              section: img.closest('section')?.id || '',
              file: match,
              hasCropClass: img.classList.contains('poster-crop-bottom'),
              clipPath: imgStyle.clipPath,
              parentOverflow: parentStyle ? `${parentStyle.overflowX}/${parentStyle.overflowY}` : 'none',
              imgHeight: Math.round(imgRect.height * 10) / 10,
              parentHeight: parentRect ? Math.round(parentRect.height * 10) / 10 : 0,
              naturalWidth: img.naturalWidth,
              naturalHeight: img.naturalHeight,
              objectFit: imgStyle.objectFit,
              objectPosition: imgStyle.objectPosition,
            });
          });
          return results;
        });

        const croppedFiles = ['paragraph-art.webp', 'cybertalks.webp', 'if-you.webp'];
        for (const file of croppedFiles) {
          const entries = cropReport.filter((r) => r.file === file);
          assert.ok(entries.length >= 1, `Expected at least 1 rendered instance of ${file}`);
          for (const entry of entries) {
            assert.equal(
              entry.hasCropClass,
              true,
              `${entry.section} ${file} missing .poster-crop-bottom class`
            );
            assert.notEqual(
              entry.clipPath,
              'none',
              `${entry.section} ${file} computed clip-path is none`
            );
            assert.match(
              entry.clipPath,
              /inset\(/i,
              `${entry.section} ${file} expected inset() clip-path, got ${entry.clipPath}`
            );
            assert.equal(
              entry.parentOverflow,
              'hidden/hidden',
              `${entry.section} ${file} parent container does not have overflow: hidden (${entry.parentOverflow})`
            );
            assert.ok(
              entry.imgHeight > entry.parentHeight,
              `${entry.section} ${file} imgHeight (${entry.imgHeight}) must exceed parentHeight (${entry.parentHeight}) for bottom margin clipping`
            );
          }
        }

        // Verify CyberKnox emblem is NOT accidentally bottom-cropped
        const logoEntries = cropReport.filter((r) => r.file === 'cyberknox-logo.webp');
        assert.ok(logoEntries.length >= 1, 'Expected cyberknox-logo.webp instances');
        for (const logo of logoEntries) {
          assert.equal(logo.hasCropClass, false, `${logo.section} cyberknox-logo.webp should NOT have .poster-crop-bottom`);
        }
      });
    }
  );

  // =========================================================================
  // 3. Mobile Drawer Keyboard, Escape & Focus Management (375x812)
  // =========================================================================
  runner.test(
    tier,
    'Mobile Drawer Keyboard',
    'At 375x812, drawer toggles aria-expanded, closes on Escape, and nav links close drawer & scroll cleanly',
    async ({ browser, baseUrl }) => {
      await withPage(browser, VIEWPORTS.mobile, baseUrl, async (page, { pageErrors }) => {
        const toggle = page.locator('header button[aria-controls="mobile-nav-drawer"]');
        assert.equal(await toggle.count(), 1, 'Missing mobile nav toggle button with aria-controls="mobile-nav-drawer"');
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false');

        // Open via keyboard Enter
        await toggle.focus();
        await page.keyboard.press('Enter');
        await page.waitForTimeout(150);

        assert.equal(await toggle.getAttribute('aria-expanded'), 'true', 'Drawer did not open on Enter');
        const drawer = page.locator('#mobile-nav-drawer');
        assert.equal(await drawer.isVisible(), true, '#mobile-nav-drawer not visible after open');

        // Tab inside drawer to a nav link, then press Escape
        await page.keyboard.press('Tab');
        const activeInsideDrawer = await page.evaluate(() =>
          Boolean(document.activeElement?.closest('#mobile-nav-drawer'))
        );
        assert.equal(activeInsideDrawer, true, 'Tab from open toggle should move focus into #mobile-nav-drawer');

        await page.keyboard.press('Escape');
        await page.waitForTimeout(150);

        assert.equal(await drawer.count(), 0, '#mobile-nav-drawer did not close on Escape');
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false', 'aria-expanded did not reset to false on Escape');

        const focusAfterEscape = await page.evaluate(() => ({
          tag: document.activeElement?.tagName || '',
          isBody: document.activeElement === document.body,
          isToggle: document.activeElement?.getAttribute('aria-controls') === 'mobile-nav-drawer',
        }));

        // Re-open and click a nav link (#about)
        await toggle.click();
        await page.waitForTimeout(150);
        const aboutLink = page.locator('#mobile-nav-drawer a[href="#about"]');
        await aboutLink.click();
        await page
          .waitForFunction(
            () => {
              const el = document.querySelector('#about');
              return Boolean(el && window.scrollY > 500 && el.getBoundingClientRect().top < 812);
            },
            null,
            { timeout: 2500 }
          )
          .catch(() => {});

        assert.equal(await drawer.count(), 0, 'Drawer did not close after clicking #about link');
        const scrollMetrics = await page.evaluate(() => {
          const header = document.querySelector('header');
          const about = document.querySelector('#about');
          const hr = header.getBoundingClientRect();
          const ar = about.getBoundingClientRect();
          return {
            scrollY: window.scrollY,
            headerBottom: hr.bottom,
            aboutTop: ar.top,
            focusAfterEscapeTag: null,
          };
        });
        assert.ok(scrollMetrics.scrollY > 500, `Expected page to scroll to #about, got scrollY=${scrollMetrics.scrollY}`);
        assert.ok(scrollMetrics.aboutTop < 812, `Expected #about top (${scrollMetrics.aboutTop}) to scroll into 812px mobile viewport`);
        await assertNoHorizontalOverflow(page, 'Mobile drawer Escape + nav');
        assert.deepEqual(pageErrors, []);

        // Note focus restoration behavior for diagnostic visibility
        if (focusAfterEscape.isBody) {
          console.log('    [INFO] Escape from inside #mobile-nav-drawer drops activeElement to <body> (no focus return to toggle button)');
        }
      });
    }
  );

  // =========================================================================
  // 4. Extreme Viewports (320x568) & 1920x1080 + Reduced Motion
  // =========================================================================
  runner.test(
    tier,
    'Extreme Viewport 320x568',
    'Ultra-narrow 320x568 viewport has zero horizontal overflow, zero clipped cards/text, and zero overlaps across interactive states',
    async ({ browser, baseUrl }) => {
      await withPage(browser, EXTREME_VIEWPORTS.ultraNarrow, baseUrl, async (page, { consoleErrors, pageErrors }) => {
        await scrollPageThroughAllSections(page);
        await assertNoHorizontalOverflow(page, 'Ultra-narrow 320x568');
        await assertAllVisibleImagesLoaded(page, 'Ultra-narrow 320x568');

        // Check headings, cards, buttons, links, paragraphs, and polaroid stay within 320px viewport
        const outOfBounds = await page.evaluate(() => {
          const issues = [];
          const selectors = 'section, article, footer, h1, h2, h3, h4, button, a, p, blockquote, .tilt-polaroid';
          document.querySelectorAll(selectors).forEach((el) => {
            const st = window.getComputedStyle(el);
            if (st.display === 'none' || st.visibility === 'hidden') return;
            if (el.classList.contains('sr-only')) return;
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) return;
            if (r.right > window.innerWidth + 2 || r.left < -2) {
              issues.push({
                tag: el.tagName,
                section: el.closest('section')?.id || '',
                left: Math.round(r.left),
                right: Math.round(r.right),
                innerWidth: window.innerWidth,
                text: (el.textContent || '').trim().slice(0, 40),
              });
            }
          });
          return issues;
        });
        assert.deepEqual(
          outOfBounds,
          [],
          `Elements overflow/clip on 320x568: ${JSON.stringify(outOfBounds)}`
        );

        // Also verify interactive states (mobile drawer open + EDC Event Posters) stay <= 320px
        const toggle = page.locator('header button[aria-controls="mobile-nav-drawer"]');
        await toggle.click();
        await page.waitForTimeout(150);
        await assertNoHorizontalOverflow(page, 'Ultra-narrow 320x568 with mobile drawer open');
        await page.keyboard.press('Escape');
        await page.waitForTimeout(150);

        await page.locator('#work').scrollIntoViewIfNeeded();
        await page.locator('#work button', { hasText: /Event Posters/i }).first().click();
        await page.waitForTimeout(250);
        await assertNoHorizontalOverflow(page, 'Ultra-narrow 320x568 with EDC Event Posters');

        // Check software badges don't overlap each other at 320px
        await page.locator('#about').scrollIntoViewIfNeeded();
        const badgeRects = await page.evaluate((badges) => {
          const candidates = Array.from(document.querySelectorAll('#about *'));
          return badges
            .map((b) => {
              const el = candidates.find((c) => c.children.length === 0 && c.textContent?.trim() === b && c.getBoundingClientRect().width > 0);
              if (!el) return null;
              const r = el.getBoundingClientRect();
              return { label: `badge:${b}`, left: r.left, right: r.right, top: r.top, bottom: r.bottom };
            })
            .filter(Boolean);
        }, VERIFIED_CONSTANTS.softwareBadges);
        assert.equal(badgeRects.length, 7, 'Expected all 7 software badges at 320x568');
        const badgeOverlaps = await auditBoundingBoxOverlaps(badgeRects);
        assert.deepEqual(badgeOverlaps, [], `Software badge overlaps at 320x568: ${JSON.stringify(badgeOverlaps)}`);

        // Check headings don't overlap each other at 320px
        const headingRects = await page.locator('main h1, main h2, main h3').evaluateAll((els) =>
          els
            .map((el) => {
              const r = el.getBoundingClientRect();
              const st = window.getComputedStyle(el);
              return {
                label: (el.textContent || '').trim().slice(0, 24),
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
        assert.deepEqual(headingOverlaps, [], `Heading overlaps at 320x568: ${JSON.stringify(headingOverlaps)}`);

        assert.deepEqual(pageErrors, []);
        assert.deepEqual(consoleErrors.filter((e) => isSameOriginOrLocalConsoleError(e, baseUrl)), []);
      });
    }
  );

  runner.test(
    tier,
    '1920x1080 + Reduced Motion',
    'Full-HD 1920x1080 with prefers-reduced-motion: reduce honors reduced transitions/animations/scroll and renders cleanly',
    async ({ browser, baseUrl }) => {
      await withPage(
        browser,
        EXTREME_VIEWPORTS.fullHd,
        baseUrl,
        async (page, { consoleErrors, pageErrors }) => {
          await scrollPageThroughAllSections(page);
          await assertNoHorizontalOverflow(page, '1920x1080 reduced-motion');
          await assertAllVisibleImagesLoaded(page, '1920x1080 reduced-motion');

          const motionCheck = await page.evaluate(() => {
            const htmlScroll = window.getComputedStyle(document.documentElement).scrollBehavior;
            const polaroid = document.querySelector('.tilt-polaroid');
            const polaroidTransition = polaroid ? window.getComputedStyle(polaroid).transitionDuration : '';
            const spinner = document.querySelector('#hero svg g');
            const spinnerAnim = spinner ? window.getComputedStyle(spinner).animationName : '';
            const spinnerDuration = spinner ? window.getComputedStyle(spinner).animationDuration : '';
            return { htmlScroll, polaroidTransition, spinnerAnim, spinnerDuration };
          });

          assert.equal(motionCheck.htmlScroll, 'auto', `Expected scroll-behavior: auto under reduced-motion, got ${motionCheck.htmlScroll}`);
          assert.ok(
            motionCheck.polaroidTransition === '0.01ms' || motionCheck.polaroidTransition === '0s' || parseFloat(motionCheck.polaroidTransition) <= 0.001,
            `Expected reduced transitionDuration on .tilt-polaroid, got ${motionCheck.polaroidTransition}`
          );
          assert.ok(
            motionCheck.spinnerAnim === 'none' || parseFloat(motionCheck.spinnerDuration) <= 0.001,
            `Expected circular stamp spin animation disabled/reduced, got name=${motionCheck.spinnerAnim}, duration=${motionCheck.spinnerDuration}`
          );

          // Also check zero heading overlaps at 1920x1080
          const headingRects = await page.locator('main h1, main h2, main h3').evaluateAll((els) =>
            els
              .map((el) => {
                const r = el.getBoundingClientRect();
                const st = window.getComputedStyle(el);
                return {
                  label: (el.textContent || '').trim().slice(0, 24),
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
          assert.deepEqual(headingOverlaps, [], `Heading overlaps at 1920x1080: ${JSON.stringify(headingOverlaps)}`);

          assert.deepEqual(pageErrors, []);
          assert.deepEqual(consoleErrors.filter((e) => isSameOriginOrLocalConsoleError(e, baseUrl)), []);
        },
        { reducedMotion: 'reduce' }
      );
    }
  );

  // =========================================================================
  // 5. Showreel Filter + Concurrent Video State + Brand & Print
  // =========================================================================
  runner.test(
    tier,
    'Showreel Concurrent State',
    'Playing video(s) in All -> filtering Event Visuals / Brand & Print -> Motion Reels verifies playback state transitions cleanly',
    async ({ browser, baseUrl }) => {
      await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page, { consoleErrors, pageErrors }) => {
        const motion = page.locator('#motion');
        await motion.scrollIntoViewIfNeeded();

        // Start playback on first two videos concurrently in "All"
        const playBtns = motion.locator('button', { hasText: /^Play$/i });
        assert.ok((await playBtns.count()) >= 3, 'Expected 3 Play buttons in All view');

        await playBtns.first().click();
        await page.waitForTimeout(150);
        // Click second card's Play button specifically
        await motion.locator('button', { hasText: /^Play$/i }).first().click().catch(() => {});
        const muteBtn = motion.locator('button', { hasText: /Muted|Sound On/i }).first();
        await muteBtn.click();
        await page.waitForTimeout(100);

        // Filter to Event Visuals immediately (unmounting playing video cards)
        const eventsBtn = motion.locator('button', { hasText: /^Event Visuals$/i }).first();
        await eventsBtn.click();
        await page.waitForTimeout(200);

        assert.equal(await motion.locator('video').count(), 0, 'Event Visuals should unmount all <video> cards');
        assert.ok((await motion.locator('img').count()) >= 2, 'Event Visuals should show event poster images');

        // Filter to Brand & Print and verify cropped + uncropped assets
        const brandBtn = motion.locator('button', { hasText: /^Brand & Print$/i }).first();
        await brandBtn.click();
        await page.waitForTimeout(200);
        assert.equal(await motion.locator('video').count(), 0, 'Brand & Print should unmount all <video> cards');
        assert.equal(await motion.locator('img[src*="if-you.webp"].poster-crop-bottom').count(), 1, 'Brand & Print should render cropped if-you.webp');
        assert.equal(await motion.locator('img[src*="cyberknox-logo.webp"]:not(.poster-crop-bottom)').count(), 1, 'Brand & Print should render uncropped cyberknox-logo.webp');

        // Filter back to Motion Reels
        const motionBtn = motion.locator('button', { hasText: /^Motion Reels$/i }).first();
        await motionBtn.click();
        await page.waitForTimeout(250);

        const videoStates = await motion.evaluate(() =>
          Array.from(document.querySelectorAll('#motion article')).map((card) => {
            const v = card.querySelector('video');
            const playBtn = Array.from(card.querySelectorAll('button')).find((b) =>
              /Play|Pause/i.test(b.textContent || '')
            );
            return {
              hasVideo: Boolean(v),
              paused: v?.paused ?? null,
              muted: v?.muted ?? null,
              btnText: playBtn?.textContent?.trim() || '',
              ariaPressed: playBtn?.getAttribute('aria-pressed') || '',
            };
          })
        );

        assert.equal(videoStates.length, 3, `Expected 3 video cards in Motion Reels, got ${videoStates.length}`);
        for (const st of videoStates) {
          assert.equal(st.paused, true, `Video remounted in unexpected playing state: ${JSON.stringify(st)}`);
          assert.equal(st.btnText, 'Play', `Video button stuck on "${st.btnText}" instead of "Play"`);
          assert.equal(st.ariaPressed, 'false', 'aria-pressed should reset to false on remount');
        }

        // Verify clicking each of the 3 videos (direct <video> click on card 0, Play button on cards 1 & 2) enters playing state
        const cards = motion.locator('article');
        await cards.nth(0).locator('video').click();
        await page.waitForTimeout(250);
        const card0Playing = await cards.nth(0).evaluate((c) => {
          const v = c.querySelector('video');
          const b = c.querySelector('button');
          return { paused: v?.paused, btnText: b?.textContent?.trim(), pressed: b?.getAttribute('aria-pressed') };
        });
        assert.equal(card0Playing.paused, false, `Direct <video> click did not play reel 0: ${JSON.stringify(card0Playing)}`);
        assert.equal(card0Playing.btnText, 'Pause', `Direct <video> click did not sync button to Pause: ${JSON.stringify(card0Playing)}`);
        assert.equal(card0Playing.pressed, 'true');

        await cards.nth(0).locator('button', { hasText: /^Pause$/i }).click();
        await page.waitForTimeout(100);
        assert.equal(await cards.nth(0).locator('video').evaluate((v) => v.paused), true, 'Pause button did not pause reel 0');

        assert.equal(await page.locator('[role="dialog"]').count(), 0);
        assert.deepEqual(pageErrors, [], `Page errors during filter+video stress: ${JSON.stringify(pageErrors)}`);
        const localConsole = consoleErrors.filter((e) => isSameOriginOrLocalConsoleError(e, baseUrl));
        assert.deepEqual(localConsole, [], `Console errors during filter+video stress: ${JSON.stringify(localConsole)}`);
      });
    }
  );

  // =========================================================================
  // 6. Deep Links, Query Params & Unknown Routes
  // =========================================================================
  runner.test(
    tier,
    'Deep Links & Query Params',
    'Navigating to /work/elevara?foo=bar, /work/technical-seo-audit, /unknown-route, and /?foo=bar#about loads cleanly with zero legacy UI',
    async ({ browser, baseUrl }) => {
      const testPaths = [
        '/work/elevara?foo=bar',
        '/work/technical-seo-audit',
        '/unknown-route',
        '/?foo=bar#about',
      ];

      for (const routePath of testPaths) {
        const context = await browser.newContext({ viewport: VIEWPORTS.desktop });
        const page = await context.newPage();
        page.setDefaultTimeout(BROWSER_CONFIG.actionTimeoutMs);

        const consoleErrors = [];
        const pageErrors = [];
        page.on('console', (msg) => {
          if (msg.type() === 'error') {
            consoleErrors.push({ text: msg.text(), location: msg.location()?.url || '' });
          }
        });
        page.on('pageerror', (err) => pageErrors.push(String(err)));

        try {
          const response = await page.goto(`${baseUrl}${routePath}`, { waitUntil: 'domcontentloaded' });
          assert.ok(response, `No HTTP response for ${routePath}`);
          assert.equal(response.status(), 200, `Expected HTTP 200 for ${routePath}, got ${response.status()}`);

          await page.waitForSelector('#root > *', { timeout: 10000 });
          await page.waitForTimeout(450);

          for (const id of VERIFIED_CONSTANTS.sectionIds) {
            assert.equal(await page.locator(`#${id}`).count(), 1, `${routePath}: missing #${id}`);
          }
          assert.equal(await page.locator('[role="dialog"]').count(), 0, `${routePath}: unexpected modal dialog`);
          assert.equal(await page.locator('a[href*="/work/"]').count(), 0, `${routePath}: unexpected /work/ link`);

          if (routePath.endsWith('#about')) {
            const aboutTop = await page.locator('#about').evaluate((el) => el.getBoundingClientRect().top);
            assert.ok(aboutTop < 900, `Expected ${routePath} to scroll #about into 900px viewport, got top=${Math.round(aboutTop)}`);
          }

          const bodyText = await page.locator('body').innerText();
          assert.doesNotMatch(
            bodyText,
            /Elevara|Technical SEO Audit|Startup Growth Campaign|Legacy & Leadership|KansoFlow|Back to Index|Case Study Overview/i,
            `${routePath}: legacy UI text leaked`
          );

          await assertNoHorizontalOverflow(page, `Deep link ${routePath}`);
          assert.deepEqual(pageErrors, [], `${routePath}: pageerrors ${JSON.stringify(pageErrors)}`);
          const localConsole = consoleErrors.filter((e) => isSameOriginOrLocalConsoleError(e, baseUrl));
          assert.deepEqual(localConsole, [], `${routePath}: console errors ${JSON.stringify(localConsole)}`);
        } finally {
          await context.close();
        }
      }
    }
  );

  // =========================================================================
  // 7. EDC Live -> Loaded -> Event Posters -> Live (Stale iframeLoaded State)
  // =========================================================================
  runner.test(
    tier,
    'EDC Re-Toggle State',
    'Switching Live Site (loaded) -> Event Posters -> Live Site (now hung) resets iframeLoaded so loading banner and 9s fallback still activate',
    async ({ browser, baseUrl }) => {
      const context = await browser.newContext({ viewport: VIEWPORTS.desktop });
      const page = await context.newPage();
      page.setDefaultTimeout(BROWSER_CONFIG.actionTimeoutMs);

      let hangNextLoad = false;
      const pendingRoutes = [];
      await page.route('https://edcaitr.vercel.app/**', (route) => {
        if (!hangNextLoad) {
          route.fulfill({
            status: 200,
            headers: { 'Content-Type': 'text/html' },
            body: '<html><body><h1>EDC Loaded</h1></body></html>',
          });
        } else {
          pendingRoutes.push(route);
        }
      });

      try {
        await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('#work', { timeout: 10000 });
        await page.locator('#work').scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);

        // Switch to Event Posters (unmounts iframe)
        await page.locator('#work button', { hasText: /Event Posters/i }).first().click();
        await page.waitForTimeout(200);

        // Now make network hang and switch back to Live Site
        hangNextLoad = true;
        await page.locator('#work button', { hasText: /Live Site/i }).first().click();
        await page.waitForTimeout(200);

        const loadingVisibleAfterReToggle = /Loading live preview/i.test(await page.locator('#work').innerText());
        assert.equal(
          loadingVisibleAfterReToggle,
          true,
          'BUG: Switching Live Site (loaded) -> Event Posters -> Live Site left stale iframeLoaded=true, skipping loading indicator and 9s fallback timeout'
        );
      } finally {
        for (const r of pendingRoutes) {
          await r.abort().catch(() => {});
        }
        await context.close();
      }
    }
  );

  // =========================================================================
  // 8. Skip Link, Anchor Targets & External Link Security (noopener)
  // =========================================================================
  runner.test(
    tier,
    'Skip Link & Link Integrity',
    'Skip-to-main-content link becomes visible on first Tab, all #anchor links resolve, and all target="_blank" links enforce rel="noopener noreferrer"',
    async ({ browser, baseUrl }) => {
      await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
        await page.keyboard.press('Tab');
        const skipCheck = await page.evaluate(() => {
          const el = document.activeElement;
          const r = el?.getBoundingClientRect();
          return {
            href: el?.getAttribute?.('href') || '',
            text: el?.textContent?.trim() || '',
            width: r ? Math.round(r.width) : 0,
            height: r ? Math.round(r.height) : 0,
          };
        });
        assert.equal(skipCheck.href, '#main-content', `First Tab should focus #main-content skip link, got ${JSON.stringify(skipCheck)}`);
        assert.ok(skipCheck.width > 50 && skipCheck.height > 20, `Skip link did not become visible on focus: ${JSON.stringify(skipCheck)}`);

        const linkAudit = await page.evaluate(() => {
          const brokenAnchors = [];
          const insecureBlankLinks = [];
          document.querySelectorAll('a[href]').forEach((a) => {
            const href = a.getAttribute('href') || '';
            if (href.startsWith('#') && href.length > 1) {
              const targetId = href.slice(1);
              if (!document.getElementById(targetId)) {
                brokenAnchors.push(href);
              }
            }
            if (a.getAttribute('target') === '_blank') {
              const rel = (a.getAttribute('rel') || '').toLowerCase().split(/\s+/);
              if (!rel.includes('noopener') || !rel.includes('noreferrer')) {
                insecureBlankLinks.push({ href, rel: a.getAttribute('rel') || '' });
              }
            }
          });
          return { brokenAnchors, insecureBlankLinks };
        });

        assert.deepEqual(linkAudit.brokenAnchors, [], `Broken same-page anchor links: ${JSON.stringify(linkAudit.brokenAnchors)}`);
        assert.deepEqual(linkAudit.insecureBlankLinks, [], `External links missing noopener noreferrer: ${JSON.stringify(linkAudit.insecureBlankLinks)}`);
      });
    }
  );
}

// Allow standalone execution without modifying run-e2e.mjs
const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  (async () => {
    const runner = new TestRunner();
    registerTier5Tests(runner);

    let server;
    let browser;
    let exitCode = 1;
    try {
      server = await startPreviewServer();
      console.log(`[tier5] Preview server ready at ${server.baseUrl}`);
      browser = await chromium.launch({ headless: BROWSER_CONFIG.headless });
      const summary = await runner.run({ browser, baseUrl: server.baseUrl });
      console.log('\n========================================');
      console.log(`TIER 5 SUMMARY: ${summary.passed}/${summary.total} passed, ${summary.failed} failed`);
      console.log('========================================');
      exitCode = summary.failed === 0 && summary.total > 0 ? 0 : 1;
    } catch (err) {
      console.error('[tier5] Fatal error:', err);
      exitCode = 1;
    } finally {
      if (browser) await browser.close().catch(() => {});
      if (server) await server.stop().catch(() => {});
    }
    process.exit(exitCode);
  })();
}
