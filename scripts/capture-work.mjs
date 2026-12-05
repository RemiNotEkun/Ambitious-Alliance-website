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

const browser = await chromium.launch({
  headless: true,
});

for (const [slug, url] of sites) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });

  try {
    console.log(`Capturing ${slug}: ${url}`);

    page.setDefaultNavigationTimeout(60000);
    page.setDefaultTimeout(15000);

    const response = await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });

    if (!response) {
      console.log(`WARNING: No response received for ${slug}`);
    } else {
      console.log(`HTTP ${response.status()} - ${slug}`);
    }

    // Allow animations and page content to settle.
    await page.waitForTimeout(4000);

    // Capture normal screenshot.
    await page.screenshot({
      path: `public/work/${slug}.jpg`,
      type: "jpeg",
      quality: 85,
    });

    // Scroll to trigger lazy-loaded content.
    await page.evaluate(async () => {
      const delay = (ms) =>
        new Promise((resolve) => setTimeout(resolve, ms));

      const height = document.documentElement.scrollHeight;

      for (let y = 0; y < height; y += 600) {
        window.scrollTo(0, y);
        await delay(200);
      }

      window.scrollTo(0, 0);
    });

    await page.waitForTimeout(1500);

    // Capture full-page screenshot.
    await page.screenshot({
      path: `public/work/${slug}-full.jpg`,
      type: "jpeg",
      quality: 75,
      fullPage: true,
    });

    console.log(`SUCCESS: ${slug}`);
  } catch (error) {
    console.error(`FAILED: ${slug}`, error.message);
  } finally {
    await page.close();
  }
}

await browser.close();

console.log("All website captures completed.");