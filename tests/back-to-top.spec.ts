import { test, expect } from '@playwright/test';

test('back to top uses four independent icons and returns without overlapping theme dock', async ({ page }) => {
  await page.goto('/');
  const button = page.locator('.back-to-top');
  await expect(button).toHaveAttribute('aria-label', '回到顶部');
  await expect(button).toBeHidden();
  await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
  await expect(button).toBeVisible();
  for (const theme of ['minimal', 'light', 'dark', 'sakura']) {
    await page.locator(`[data-set-theme="${theme}"]`).click();
    await expect(button.locator('svg:visible')).toHaveCount(1);
    await expect(button.locator(`[data-top-icon="${theme}"]`)).toBeVisible();
  }
  if (test.info().project.name === 'desktop') {
    await page.setViewportSize({ width: 1920, height: 1080 });
    const bounds = await page.evaluate(() => {
      const shell = document.querySelector('.site-shell')!.getBoundingClientRect();
      const top = document.querySelector('.back-to-top')!.getBoundingClientRect();
      return { shellRight: shell.right, buttonRight: top.right };
    });
    expect(Math.abs(bounds.buttonRight - bounds.shellRight)).toBeLessThan(2);
  }
  const rect = await button.boundingBox();
  const dock = await page.locator('.theme-dock').boundingBox();
  expect(rect!.y + rect!.height).toBeLessThan(dock!.y);
  await page.locator('#locale-select').selectOption('en-US');
  await expect(button).toHaveAttribute('aria-label', 'Back to top');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await button.focus();
  await page.keyboard.press('Enter');
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(button).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(button).toBeHidden();
});
