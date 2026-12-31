import { test, expect } from '@playwright/test';

test('about links target introduction and album keeps a separate anchor', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('.hero-actions a[href="#about"]').click();
  await expect(page).toHaveURL(/#about$/);
  await expect(page.locator('#about')).toHaveClass(/about-section/);
  await expect(page.locator('#photos')).toHaveClass(/photos-section/);
  await expect(page.locator('.nav-link[href="#about"]')).toHaveAttribute('aria-current', 'location');
});

test('share metadata is static for crawlers and follows browser locale', async ({ page, request }) => {
  const html = await (await request.get('/')).text();
  expect(html).toContain('property="og:title" content="SakuraMikku · 代码与浪漫"');
  expect(html).toContain('https://blog.syjx.space/social-cover.png');
  const cover = await request.get('/social-cover.png');
  expect(cover.ok()).toBe(true);
  expect(cover.headers()['content-type']).toContain('image/png');
  await page.goto('/');
  await page.locator('[data-locale-select]').selectOption('en-US');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'SakuraMikku · Code & Romance');
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US');
  await page.locator('.photo-gallery').scrollIntoViewIfNeeded();
  await page.locator('[data-photo-pause]').click();
  await page.locator('.photo-dots button').first().click();
  await expect(page.locator('.photo-image')).toHaveAttribute('alt', /light blue printed top/);
  await page.locator('[data-locale-select]').selectOption('zh-CN');
  await expect(page.locator('.photo-image')).toHaveAttribute('alt', /浅蓝色印花上衣/);
});

test('Vibe Coding signature is visible above the theme dock at the page bottom', async ({ page }) => {
  await page.goto('/');
  const badge = page.locator('.site-footer > :last-child').getByText('Vibe Coding', { exact: true });
  const dock = page.locator('.theme-dock');
  await expect(badge).toBeVisible();
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await expect(badge).toBeInViewport({ ratio: 1 });
  const [badgeBox, dockBox] = await Promise.all([badge.boundingBox(), dock.boundingBox()]);
  expect(badgeBox!.y + badgeBox!.height).toBeLessThan(dockBox!.y);
});
