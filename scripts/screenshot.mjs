import { chromium } from 'playwright';
import { existsSync, mkdirSync } from 'fs';

const SCREENSHOT_DIR = 'docs/screenshots';
const WEB_URL = 'http://localhost:5173';
const ADMIN_URL = 'http://localhost:8000';

if (!existsSync(SCREENSHOT_DIR)) {
  mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

const webPages = [
  { name: 'home-desktop', path: '/', width: 1440, height: 900 },
  { name: 'home-mobile', path: '/', width: 375, height: 812 },
  { name: 'products-desktop', path: '/products', width: 1440, height: 900 },
  { name: 'products-mobile', path: '/products', width: 375, height: 812 },
  { name: 'cart-desktop', path: '/cart', width: 1440, height: 900 },
  { name: 'checkout-desktop', path: '/checkout', width: 1440, height: 900 },
];

const adminPages = [
  { name: 'admin-login', path: '/login', width: 1440, height: 900, needsAuth: false },
  { name: 'admin-dashboard', path: '/', width: 1440, height: 900, needsAuth: true },
  { name: 'admin-products', path: '/products', width: 1440, height: 900, needsAuth: true },
  { name: 'admin-categories', path: '/categories', width: 1440, height: 900, needsAuth: true },
  { name: 'admin-brands', path: '/brands', width: 1440, height: 900, needsAuth: true },
  { name: 'admin-orders', path: '/orders', width: 1440, height: 900, needsAuth: true },
];

async function waitForUrl(page, url, retries = 30) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await page.goto(url, { waitUntil: 'networkidle', timeout: 10000 });
      if (response && response.ok()) return true;
    } catch {
      await new Promise(r => setTimeout(r, 2000));
    }
  }
  return false;
}

async function loginAdmin(page) {
  console.log('  Logging in as admin...');
  await page.goto(`${ADMIN_URL}/login`, { waitUntil: 'networkidle', timeout: 15000 });
  await page.fill('input[type="email"]', 'admin@shopcart.local');
  await page.fill('input[type="password"]', 'password');
  await page.click('button[type="submit"]');
  await page.waitForURL('**/');
  await page.waitForTimeout(1000);
  console.log('  Login successful');
}

(async () => {
  console.log('Launching browser...');
  const browser = await chromium.launch({ headless: true });

  // Capture web pages
  console.log('\n--- Web Pages ---');
  for (const { name, path, width, height } of webPages) {
    console.log(`Capturing ${name} (${width}x${height})...`);
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();

    const ready = await waitForUrl(page, WEB_URL);
    if (!ready) {
      console.warn(`  Skipping ${name} - web app not reachable at ${WEB_URL}`);
      await context.close();
      continue;
    }

    if (path !== '/') {
      await page.goto(`${WEB_URL}${path}`, { waitUntil: 'networkidle', timeout: 15000 });
    }

    await page.waitForTimeout(1500);
    await page.screenshot({
      path: `${SCREENSHOT_DIR}/${name}.png`,
      fullPage: true,
    });
    console.log(`  Saved ${SCREENSHOT_DIR}/${name}.png`);
    await context.close();
  }

  // Capture admin pages
  console.log('\n--- Admin Pages ---');
  for (const { name, path, width, height, needsAuth } of adminPages) {
    console.log(`Capturing ${name} (${width}x${height})...`);
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();

    const ready = await waitForUrl(page, ADMIN_URL);
    if (!ready) {
      console.warn(`  Skipping ${name} - admin not reachable at ${ADMIN_URL}`);
      await context.close();
      continue;
    }

    if (needsAuth) {
      await loginAdmin(page);
    }

    const targetUrl = needsAuth ? `${ADMIN_URL}${path}` : `${ADMIN_URL}${path}`;
    await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 15000 });
    await page.waitForTimeout(1500);
    await page.screenshot({
      path: `${SCREENSHOT_DIR}/${name}.png`,
      fullPage: true,
    });
    console.log(`  Saved ${SCREENSHOT_DIR}/${name}.png`);
    await context.close();
  }

  await browser.close();
  console.log('\nDone!');
})();
