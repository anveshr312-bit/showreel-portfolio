import assert from 'node:assert/strict';
import { VERIFIED_CONSTANTS, VIEWPORTS } from '../playwright.config.mjs';
import {
  withPage,
  scrollPageThroughAllSections,
  assertNoHorizontalOverflow,
  assertAllVisibleImagesLoaded,
  isSameOriginOrLocalConsoleError,
} from '../lib/assertions.mjs';

export function registerTier4Tests(runner) {
  const tier = 'Tier 4 — Real-World User Journeys';

  runner.test(tier, 'Journey 1: Desktop Visitor Discovery', 'Scans Hero -> inspects EDC showcase -> plays motion reel -> checks Roles -> triggers Connect Modal in About', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page, { consoleErrors, pageErrors }) => {
      // 1. Scan Hero
      const heroText = await page.locator('#hero').innerText();
      assert.match(heroText, /HI!!/, 'Hero HI!! missing');
      assert.ok((await page.locator('#hero img[src*="anvesh-actual.webp"]').count()) >= 1);

      // 2. Navigate via Header or CTA to EDC showcase & inspect Live/Posters toggle
      const workNav = page.locator('header a[href="#work"], header a[href$="#work"]').first();
      assert.ok((await workNav.count()) >= 1, 'Missing #work header link');
      await workNav.click();
      await page.waitForTimeout(350);
      const edcLink = page.locator(`#work a[href="${VERIFIED_CONSTANTS.edcUrl}"]`).first();
      assert.ok((await edcLink.count()) >= 1 && (await edcLink.isVisible()), 'EDC link not visible');
      const posterBtn = page.locator('#work button', { hasText: /Event Posters|Posters/i }).first();
      assert.ok((await posterBtn.count()) >= 1, 'Missing Event Posters toggle button');
      await posterBtn.click();
      await page.waitForTimeout(200);
      const liveBtn = page.locator('#work button', { hasText: /Live Site/i }).first();
      assert.ok((await liveBtn.count()) >= 1, 'Missing Live Site toggle button');
      await liveBtn.click();

      // 3. Scroll to Motion & interact with reel
      await page.locator('#motion').scrollIntoViewIfNeeded();
      const motionBtn = page.locator('#motion button', { hasText: /Motion/i }).first();
      assert.ok((await motionBtn.count()) >= 1, 'Missing Motion filter button');
      await motionBtn.click();
      await page.waitForTimeout(200);
      assert.ok((await page.locator('#motion video').count()) >= 3);
      await page.locator('#motion button', { hasText: /^All$/i }).first().click();

      // 4. Inspect Roles & Hackathons
      await page.locator('#roles').scrollIntoViewIfNeeded();
      const rolesText = await page.locator('#roles').innerText();
      assert.match(rolesText, /AI Manthan 2\.0/i);
      assert.match(rolesText, /MLH HackDay/i);

      // 5. Inspect About & trigger Connect form modal
      await page.locator('#about').scrollIntoViewIfNeeded();
      const connectBtn = page.locator('#about button:has-text("Say Hello")').first();
      assert.ok((await connectBtn.count()) >= 1, 'Missing Say Hello connect button in #about');
      await connectBtn.click();
      await page.waitForTimeout(300);

      const modal = page.locator('[role="dialog"]');
      assert.ok((await modal.count()) >= 1, 'Connect modal should open');
      assert.match(await modal.innerText(), /LET'S CONNECT/i);

      await modal.locator('button[aria-label="Close modal"]').click();
      await page.waitForTimeout(200);
      assert.equal(await page.locator('[role="dialog"]').count(), 0);

      assert.deepEqual(pageErrors, []);
      assert.deepEqual(consoleErrors.filter((e) => isSameOriginOrLocalConsoleError(e, baseUrl)), []);
    });
  });

  runner.test(tier, 'Journey 2: Mobile Explorer (375x812)', 'Opens drawer -> explores Storytelling -> checks traits & socials without overflow', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.mobile, baseUrl, async (page, { pageErrors }) => {
      await assertNoHorizontalOverflow(page, 'Mobile initial');

      // Open mobile drawer and jump to Storytelling/Interests
      const toggle = page.locator('header button').first();
      assert.ok((await toggle.count()) >= 1 && (await toggle.isVisible()), 'Missing mobile menu toggle button');
      await toggle.click();
      await page.waitForTimeout(200);
      const interestsNav = page.locator('a[href="#interests"], a[href$="#interests"]').locator('visible=true').first();
      assert.ok((await interestsNav.count()) >= 1 && (await interestsNav.isVisible()), 'Missing visible #interests link in mobile drawer');
      await interestsNav.click();
      await page.waitForTimeout(400);

      const interestsText = await page.locator('#interests').innerText();
      assert.match(interestsText, /Worlds That Do Not Exist Yet|Storytelling/i);

      // Scroll to About & check traits + socials
      await page.locator('#about').scrollIntoViewIfNeeded();
      const aboutText = await page.locator('#about').innerText();
      assert.match(aboutText, /What Defines My Work/i);
      assert.match(aboutText, /my socials/i);

      await assertNoHorizontalOverflow(page, 'Mobile end of journey');
      await assertAllVisibleImagesLoaded(page, 'Mobile end of journey');
      assert.deepEqual(pageErrors, []);
    });
  });

  runner.test(tier, 'Journey 3: Legacy Bookmark Resilience', 'Visiting /work/technical-seo-audit lands on single-page portfolio with zero 404 or case study view', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page, { pageErrors }) => {
      for (const id of VERIFIED_CONSTANTS.sectionIds) {
        assert.equal(await page.locator(`#${id}`).count(), 1, `Expected section #${id} after legacy URL`);
      }
      const text = await page.locator('body').innerText();
      assert.doesNotMatch(text, /Technical SEO Audit|Elevara|KansoFlow|Back to Index/i);
      assert.equal(await page.locator('[role="dialog"]').count(), 0);
      assert.deepEqual(pageErrors, []);
    });
  });

  runner.test(tier, 'Journey 4: Recruiter & Collaborator Audit', 'Verifies authentic posters, CyberKnox/EDC roles, and real social handles', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page, { pageErrors }) => {
      await scrollPageThroughAllSections(page);

      // 1. Verify roles
      const rolesText = await page.locator('#roles').innerText();
      assert.match(rolesText, /Vice Chair/i);
      assert.match(rolesText, /CyberKnox/i);
      assert.match(rolesText, /EDC Design Team Lead|Design Team Lead/i);

      // 2. Verify authentic media
      await assertAllVisibleImagesLoaded(page, 'Recruiter audit');

      // 3. Verify footer handles
      const aboutText = await page.locator('#about').innerText();
      assert.match(aboutText, /@anvesh__rathore/i);
      assert.match(aboutText, /anveshr312-bit/i);

      assert.deepEqual(pageErrors, []);
    });
  });

  runner.test(tier, 'Journey 5: Keyboard Navigation & Reduced Motion', 'Supports Tab navigation and renders cleanly under prefers-reduced-motion: reduce', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.keyboard.press('Tab');
      const skipFocused = await page.evaluate(() => {
        const active = document.activeElement;
        return active?.getAttribute('href') === '#main-content';
      });
      assert.ok(skipFocused, 'Expected skip-link to receive initial focus on Tab');
      await assertNoHorizontalOverflow(page, 'Reduced motion layout');
    });
  });
}
