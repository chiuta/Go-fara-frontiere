// Test: în „Despre”, statisticile locale (partide jucate/câștigate) pot fi șterse după confirmare. Rulare: node tests/stats-reset.test.mjs
import {launch, check, summary} from "./_lib.mjs";
for (const L of ["ro-RO", "en-US", "hu-HU"]) {
  const {browser, page, st} = await launch({locale: L});
  await page.waitForTimeout(2000);
  await page.evaluate(() => { prefs.stats = {played: 5, won: 2}; savePrefs(); const r = buildAbout(); r.id = "tst-about"; document.body.appendChild(r); });
  const b = page.locator("#tst-about button");
  check(`${L}: buton de resetare prezent`, (await b.count()) === 1);
  await b.click(); await page.waitForSelector("dialog.fff-dlg[open]");
  await page.locator("dialog.fff-dlg[open] button").first().click(); await page.waitForTimeout(300);
  check(`${L}: „Nu” păstrează statisticile`, (await page.evaluate(() => prefs.stats.played)) === 5);
  await b.click(); await page.waitForSelector("dialog.fff-dlg[open]");
  await page.locator("dialog.fff-dlg[open] button").last().click(); await page.waitForTimeout(400);
  check(`${L}: „Da” șterge și persistă`, await page.evaluate(() => prefs.stats.played === 0 && JSON.parse(localStorage.getItem(PREF_KEY)).stats.played === 0));
  check(`${L}: fără erori`, st.errs.length === 0, st.errs);
  await browser.close();
}
summary();
