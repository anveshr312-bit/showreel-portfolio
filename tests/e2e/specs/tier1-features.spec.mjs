import assert from 'node:assert/strict';
import { VERIFIED_CONSTANTS, VIEWPORTS } from '../playwright.config.mjs';
import { withPage, scrollPageThroughAllSections } from '../lib/assertions.mjs';

export function registerTier1Tests(runner) {
  const tier = 'Tier 1 — Feature Coverage';

  // =========================================================================
  // F1 / F2 / F3 — Design System, Fonts, Verified Metadata & Single-Page Arch
  // =========================================================================
  runner.test(tier, 'F1-F3: Foundation', 'Title and meta description reflect Anvesh personal creative portfolio', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      const title = await page.title();
      const desc = await page.locator('meta[name="description"]').getAttribute('content');
      assert.match(title, /Anvesh Rathore/i, `Unexpected title: ${title}`);
      assert.ok(desc && desc.length > 20, 'Meta description should be non-empty');
      assert.doesNotMatch(title + ' ' + desc, /Technical SEO|Marketing Automation|growth strategy/i, 'Legacy SEO/growth metadata still present');
    });
  });

  runner.test(tier, 'F1-F3: Foundation', 'Dark zine canvas, cool newsprint About spread, and zero Instrument Serif font', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      const styles = await page.evaluate(() => {
        const parseRgb = (cssColor) => {
          const m = cssColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
          if (!m) return null;
          return [Number(m[1]), Number(m[2]), Number(m[3])];
        };
        const hero = document.querySelector('#hero') || document.body;
        const about = document.querySelector('#about');
        const allTextEls = Array.from(document.querySelectorAll('h1, h2, h3, p, body'));
        const usedInstrumentSerif = allTextEls.some((el) =>
          window.getComputedStyle(el).fontFamily.toLowerCase().includes('instrument serif')
        );
        const bodyBg = window.getComputedStyle(document.body).backgroundColor;
        const heroBg = window.getComputedStyle(hero).backgroundColor;
        const aboutBg = about ? window.getComputedStyle(about).backgroundColor : '';
        return {
          bodyRgb: parseRgb(bodyBg),
          heroRgb: parseRgb(heroBg),
          aboutRgb: parseRgb(aboutBg),
          aboutBg,
          usedInstrumentSerif,
        };
      });

      assert.equal(styles.usedInstrumentSerif, false, 'Instrument Serif font must not be used');
      const darkRgb = styles.heroRgb || styles.bodyRgb;
      assert.ok(darkRgb, 'Could not parse hero/body background RGB');
      const darkMax = Math.max(...darkRgb);
      assert.ok(darkMax < 45, `Expected dark matte canvas on Hero/Body, got rgb(${darkRgb.join(',')})`);

      assert.ok(styles.aboutRgb, 'About section (#about) must exist with a computed background color');
      const [r, g, b] = styles.aboutRgb;
      assert.ok(r > 180 && g > 180 && b > 180, `Expected light newsprint background on #about, got rgb(${r},${g},${b})`);
    });
  });

  runner.test(tier, 'F1-F3: Foundation', 'All 6 semantic sections (#hero, #work, #motion, #roles, #interests, #about) exist', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      for (const id of VERIFIED_CONSTANTS.sectionIds) {
        const count = await page.locator(`section#${id}, #${id}`).count();
        assert.ok(count >= 1, `Missing required section #${id}`);
      }
    });
  });

  runner.test(tier, 'F1-F3: Foundation', 'Zero /work/:slug case study links exist anywhere on the page', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      const workLinks = await page.locator('a[href*="/work/"]').count();
      assert.equal(workLinks, 0, `Expected 0 links to /work/:slug, found ${workLinks}`);
    });
  });

  // =========================================================================
  // F4 — Minimal Sticky Navigation Header
  // =========================================================================
  runner.test(tier, 'F4: Header', 'Header is visible and sticky/fixed near top on desktop', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      const header = page.locator('header').first();
      await header.waitFor({ state: 'visible' });
      const info = await header.evaluate((el) => {
        const st = window.getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return { position: st.position, top: r.top, height: r.height };
      });
      assert.ok(['sticky', 'fixed'].includes(info.position), `Expected sticky/fixed header, got ${info.position}`);
      assert.ok(info.top >= -2 && info.top <= 24, `Header top=${info.top} not near top`);
    });
  });

  // =========================================================================
  // F7 — EDC Showcase (#work)
  // =========================================================================
  runner.test(tier, 'F7: EDC AITR', 'EDC AITR live link points to https://edcaitr.vercel.app with target="_blank"', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      const link = page.locator(`#work a[href="${VERIFIED_CONSTANTS.edcUrl}"]`).first();
      assert.ok((await link.count()) >= 1, `Missing link to ${VERIFIED_CONSTANTS.edcUrl} in #work`);
      const target = await link.getAttribute('target');
      assert.equal(target, '_blank', 'EDC live link must open in _blank');
    });
  });

  // =========================================================================
  // F8 — Creative & Motion (#motion)
  // =========================================================================
  runner.test(tier, 'F8: Creative & Motion', 'All 3 inline HTML5 video reels exist', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      const videoSources = await page.locator('#motion video').evaluateAll((videos) =>
        videos.map((v) => {
          const srcAttr = v.getAttribute('src') || '';
          const childSrc = v.querySelector('source')?.getAttribute('src') || '';
          return srcAttr || childSrc;
        })
      );
      for (const expectedVideo of VERIFIED_CONSTANTS.authenticMedia.videos) {
        assert.ok(
          videoSources.some((s) => s.includes(expectedVideo)),
          `Missing inline video ${expectedVideo} in #motion`
        );
      }
    });
  });

  // =========================================================================
  // F9 — Roles (#roles)
  // =========================================================================
  runner.test(tier, 'F9: Roles & Chapters', 'Roles section includes EDC Design Team Lead', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      const text = await page.locator('#roles').innerText();
      assert.match(text, /Entrepreneurship Development Cell|EDC/i);
      assert.match(text, /Design Team Lead/i);
    });
  });

  // =========================================================================
  // F10 — Storytelling (#interests)
  // =========================================================================
  runner.test(tier, 'F10: Storytelling', 'Storytelling & World-Building copy renders in #interests', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      const text = await page.locator('#interests').innerText();
      assert.match(text, /Storytelling|World-Building|Worlds That Do Not Exist Yet/i);
      assert.match(text, /fictional worlds|lore|character|continuity/i);
    });
  });

  runner.test(tier, 'F10: Stripped Sections', 'Notes to Self and Things I Love sticker board are stripped out', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      const text = await page.locator('#interests').innerText();
      assert.doesNotMatch(text, /Playful Sticker Board/i);
      assert.doesNotMatch(text, /Notes To Self/i);
    });
  });

  // =========================================================================
  // F6 — About / Resume / Socials (#about)
  // =========================================================================
  runner.test(tier, 'F6: About & Resume', 'Footer profile image loads from /showreel/footer-profile.webp', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      const img = page.locator('#about img[src*="footer-profile.webp"]').first();
      assert.ok((await img.count()) >= 1, 'Expected /showreel/footer-profile.webp inside #about');
      const state = await img.evaluate((el) => ({
        complete: el.complete,
        naturalWidth: el.naturalWidth,
      }));
      assert.ok(state.complete && state.naturalWidth > 0, 'Footer profile image failed to load');
    });
  });

  runner.test(tier, 'F6: Stripped Sections', 'Software badges, Education, and Licenses are stripped out', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      const text = await page.locator('#about').innerText();
      assert.doesNotMatch(text, /\bSoftware Skills\b/i);
      assert.doesNotMatch(text, /\bEducation\b/i);
      assert.doesNotMatch(text, /\bLicense & Certification\b/i);
    });
  });

  // =========================================================================
  // Connect Modal Interactive Test
  // =========================================================================
  runner.test(tier, 'Connect Modal', 'Clicking "Say Hello" opens streetwear ConnectModal overlay with Name/Email/Message', async ({ browser, baseUrl }) => {
    await withPage(browser, VIEWPORTS.desktop, baseUrl, async (page) => {
      const sayHelloBtn = page.locator('header button:has-text("Say Hello")');
      await sayHelloBtn.click();
      await page.waitForTimeout(300);

      const modal = page.locator('[role="dialog"]');
      assert.ok((await modal.count()) >= 1, 'ConnectModal should open');
      const modalText = await modal.innerText();
      assert.match(modalText, /LET'S CONNECT/i);
      assert.match(modalText, /The connections we build make us who we are/i);

      // Verify form inputs
      assert.ok((await modal.locator('input[type="text"]').count()) >= 1, 'Missing Name input');
      assert.ok((await modal.locator('input[type="email"]').count()) >= 1, 'Missing Email input');
      assert.ok((await modal.locator('textarea').count()) >= 1, 'Missing Message textarea');

      // Close modal
      const closeBtn = modal.locator('button[aria-label="Close modal"]');
      await closeBtn.click();
      await page.waitForTimeout(200);
      assert.equal(await page.locator('[role="dialog"]').count(), 0, 'ConnectModal should close');
    });
  });
}
