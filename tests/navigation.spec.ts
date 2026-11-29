import { test, expect } from '@playwright/test';

test('five bilingual navigation links reach sections and update active state', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const nav = page.locator('.site-header > nav');
  await expect(nav.locator('a')).toHaveText(['首页', '关于', '技术栈', '最近项目', '联系']);
  await nav.getByText('最近项目', { exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(nav.locator('[href="#projects"]')).toHaveAttribute('aria-current', 'location');
  await page.locator('[data-locale-select]').selectOption('en-US');
  await expect(nav.locator('a')).toHaveText(['Home', 'About', 'Tech stack', 'Recent projects', 'Contact']);
  await nav.getByText('Contact', { exact: true }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(nav.locator('[href="#contact"]')).toHaveAttribute('aria-current', 'location');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
