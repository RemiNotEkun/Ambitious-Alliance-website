import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const sites = [
  ["acres-group", "https://acresgroup.org"],
  ["comercio-international", "https://comerciointl.com"],
  ["koop-africa", "https://koopafrica.com"],
  ["cmdc-global", "https://cmdcglobal.com"],
  ["sunflower-power", "https://sunflowerpower.io"],
  ["cestlap", "https://cestlap.com"],
  ["needit", "https://needit.ng"],
];

await mkdir("public/work", { recursive: true });

const browser = await chromium.launch();

for (const [slug, url] of sites) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 }
  });

  try {
    console.log(`Opening: ${url}`);

    await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 60000
    });

    await page.waitForTimeout(5000);

    await page.screenshot({
      path: `public/work/${slug}.jpg`,
      type: "jpeg",
      quality: 85,
      fullPage: true,
    });

    console.log(`CAPTURED: ${slug}`);

  } catch (e) {
    console.log(`FAILED: ${slug}`, e.message);

  } finally {
    await page.close();
  }
}

await browser.close();

console.log("Website capture process completed.");