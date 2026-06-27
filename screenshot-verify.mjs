import { chromium } from 'playwright';

const SCRATCHPAD = process.env.SCRATCHPAD;
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.setViewportSize({ width: 1280, height: 900 });
await page.goto('http://localhost:4200', { waitUntil: 'networkidle', timeout: 15000 });
await page.waitForSelector('.shell', { timeout: 10000 });

const title  = await page.textContent('.hero__title');
const lede   = await page.textContent('.hero__lede');
const panels = await page.$$eval('article h3', els => els.map(e => e.textContent?.trim()));
const chips  = await page.$$eval('.badge', els => els.map(e => e.textContent?.trim()));

console.log('TITLE:', title?.trim());
console.log('LEDE:', lede?.trim());
console.log('PANELS:', JSON.stringify(panels));
console.log('CHIPS:', JSON.stringify(chips));

await page.screenshot({ path: `${SCRATCHPAD}/aurora-screenshot.png`, fullPage: true });
console.log('Screenshot saved.');
await browser.close();
