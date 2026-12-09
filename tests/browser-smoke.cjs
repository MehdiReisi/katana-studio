const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    page.on("pageerror", error => errors.push(error.message));
    await page.addInitScript(() => {
      const settings = {
        default_language: "fa",
        background: { type: "original", value: "" },
        appearance: {},
        profile: { phone1: "+1234567890" },
        contact: null
      };
      const client = {
        from(table) {
          return {
            select() { return this; },
            eq() { return this; },
            order() { return this; },
            limit() { return this; },
            maybeSingle() { return Promise.resolve({ data: { settings }, error: null }); },
            then(resolve, reject) {
              return Promise.resolve({ data: [], error: null }).then(resolve, reject);
            }
          };
        },
        auth: { getSession: () => Promise.resolve({ data: { session: null }, error: null }) }
      };
      window.supabase = { createClient: () => client };
    });
    await page.route("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2*", route => route.fulfill({ status: 200, body: "" }));

    await page.goto("http://127.0.0.1:4173/?lang=fa", { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.documentElement.lang === "fa");
    assert.equal(await page.locator("html").getAttribute("dir"), "rtl");
    assert.match(await page.title(), /KATANA/);
    await page.waitForFunction(() => document.querySelector("#dynamic-contact-details")?.textContent.includes("تلفن 1"));

    await page.locator("#language-trigger").click();
    await page.locator('[data-language="ja"]').click();
    await page.waitForFunction(() => document.documentElement.lang === "ja");
    assert.equal(await page.locator("html").getAttribute("dir"), "ltr");
    assert.match(await page.title(), /KATANA/);
    await page.waitForFunction(() => document.querySelector("#dynamic-contact-details")?.textContent.includes("電話 1"));
    assert.match(await page.locator('link[rel="canonical"]').getAttribute("href"), /lang=ja/);

    await page.locator("#language-trigger").click();
    await page.locator('[data-language="en"]').click();
    await page.waitForFunction(() => document.documentElement.lang === "en");
    await page.waitForFunction(() => document.querySelector("#dynamic-contact-details")?.textContent.includes("Phone 1"));
    assert.match(await page.locator('link[rel="canonical"]').getAttribute("href"), /lang=en/);

    await page.locator("#more-trigger").click();
    assert.equal(await page.locator("#more-menu").isVisible(), true);
    assert.equal(await page.locator('#more-menu a[href="admin.html"]').count(), 1);
    assert.equal(await page.locator("#products-section").isHidden(), true);
    const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert.equal(desktopOverflow, false, "Public page must not scroll horizontally on desktop");

    await page.setViewportSize({ width: 375, height: 812 });
    await page.waitForTimeout(150);
    const publicOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert.equal(publicOverflow, false, "Public page must not scroll horizontally on mobile");

    await page.goto("http://127.0.0.1:4173/admin.html", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("#loginBox");
    assert.equal(await page.locator("#loginBox").isVisible(), true);
    assert.equal(await page.locator("#app").isHidden(), true);
    assert.equal(await page.locator("#coverFile").getAttribute("accept"), "image/png,image/jpeg,image/webp,image/gif");
    assert.equal(await page.locator("#status option[value=archived]").count(), 0, "Admin status choices must match the database constraint");
    assert.equal(await page.locator("#profileDisplayName").count(), 1, "Admin profile name editor must be available");
    assert.equal(await page.locator("#profileEmail").getAttribute("readonly"), "", "Admin login email must remain read-only in profile settings");
    assert.equal(await page.locator("#galleryFiles").getAttribute("multiple"), "");
    assert.equal(await page.locator("#backgroundFile").count(), 1);
    await page.setViewportSize({ width: 375, height: 812 });
    const adminOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert.equal(adminOverflow, false, "Admin login must not scroll horizontally on mobile");

    assert.deepEqual(errors, [], "No uncaught browser JavaScript errors");
    console.log("PASS: language switching, RTL/LTR, localized contacts, canonical URLs, menu, mobile/desktop layout, and admin login/upload controls");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
