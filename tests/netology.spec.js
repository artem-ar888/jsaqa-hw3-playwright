const { test, expect } = require('@playwright/test');
const baseUrl = 'https://netology.ru';
const path = require('path');
const { email, password } = require(path.resolve('./user.js'));
const { takeScreenshot } = require(path.resolve('./screenshotHelper.js'));

function getFullUrl(urlPath) {
  return `${baseUrl}${urlPath}`;
}

const generateUniqueEmail = () => {
  const timestamp = Date.now();
  return `test-user-${timestamp}@example.com`;
}

test('successful authorization', async ({ page }) => {
  await page.goto(getFullUrl('/?modal=sign_in'));

  // Click text=Войти по почте
  await Promise.all([
    page.waitForNavigation(),
    page.click('text=Войти по почте'),
  ]);

  // SCREENSHOT
  await takeScreenshot(page, 'after-open');

  // Fill [placeholder="Email"]
  await page.fill('[placeholder="Email"]', email);
  // Fill [placeholder="Пароль"]
  await page.fill('[placeholder="Пароль"]', password);

  // SCREENSHOT
  await takeScreenshot(page, 'post-form-fill');
  
  // Click [data-testid="login-submit-btn"]
  await Promise.all([
    page.waitForNavigation(),
    page.click('[data-testid="login-submit-btn"]'),
  ]);
  // Waitting for DOM loading
  await page.waitForLoadState('domcontentloaded');
  // Waitting for the element to appear on the page
  await page.waitForSelector('[data-testid="profile-programs-content"]');

  // SCREENSHOT
  await takeScreenshot(page, 'after-click');

  // Get the element
  const profileElement = await page.$(
    '[data-testid="profile-programs-content"]',
  );
  //Check whether the element is visible
  const isVisible = await page.evaluate(
    (el) => window.getComputedStyle(el).display !== 'none',
    profileElement,
  );
  // Checking element visibillity
  expect(isVisible).toBe(true);
});


test('unsuccessful authorization', async ({ page }) => {
  await page.goto(getFullUrl('/?modal=sign_in'));
  // Click text=Войти по почте
  await Promise.all([
    page.waitForNavigation(),
    page.click('text=Войти по почте'),
  ]);

  // SCREENSHOT
  await takeScreenshot(page, 'after-open');

  // Fill [placeholder="Email"]
  await page.fill('[placeholder="Email"]', generateUniqueEmail());
  // Fill [placeholder="Пароль"]
  await page.fill('[placeholder="Пароль"]', '123456');

  // SCREENSHOT
  await takeScreenshot(page, 'post-form-fill');

  // Click [data-testid="login-submit-btn"]
  await page.click('[data-testid="login-submit-btn"]');
  // Waitting for the element to appear on the page
  await page.waitForSelector('[data-testid="login-error-hint"]');

  // SCREENSHOT
  await takeScreenshot(page, 'after-click');

  // Get the element
  const profileElement = await page.$(
    '[data-testid="login-error-hint"]',
  );
  //Check whether the element is visible
  const isVisible = await page.evaluate(
    (el) => window.getComputedStyle(el).display !== 'none',
    profileElement,
  );
  // Checking element visibillity
  expect(isVisible).toBe(true);
});
