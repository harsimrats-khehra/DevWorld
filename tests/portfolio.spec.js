import { test, expect } from '@playwright/test';

test('intro can start the world and landmark panels can be dismissed', async ({ page, isMobile }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Harsimrat's DevWorld/i })).toBeVisible();

  await page.getByRole('button', { name: /START QUEST/i }).click();
  await expect(page.getByRole('heading', { name: 'THE DEVVERSE' })).toBeVisible();
  if (isMobile) {
    await expect(page.getByRole('button', { name: 'Toggle menu' })).toBeVisible();
    await page.getByRole('button', { name: 'Toggle menu' }).click();
    await page.getByRole('button', { name: 'ABOUT' }).click();
  } else {
    await expect(page.getByRole('navigation', { name: 'Portfolio sections' })).toBeVisible();
    await page.getByRole('navigation').getByRole('button', { name: 'ABOUT' }).click();
  }
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'The person behind the keyboard' })).toBeVisible();
  const closeButton = page.getByRole('button', { name: 'Close panel' });
  await expect(closeButton).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(closeButton).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(isMobile
    ? page.getByRole('button', { name: 'Toggle menu' })
    : page.getByRole('navigation').getByRole('button', { name: 'ABOUT' })
  ).toBeFocused();
});

test('skip intro opens About and mobile navigation opens a selected section', async ({ page, isMobile }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /SKIP INTRO/i }).click();
  await expect(page.getByRole('dialog')).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);

  if (isMobile) {
    await expect(page.getByRole('button', { name: 'Jump' })).toBeVisible();
    await page.getByRole('button', { name: 'Toggle menu' }).click();
    await expect(page.getByRole('button', { name: 'PROJECTS' })).toBeVisible();
    await page.getByRole('button', { name: 'PROJECTS' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Things I am building' })).toBeVisible();
  } else {
    await page.getByRole('navigation').getByRole('button', { name: 'PROJECTS' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
  }
});


test('3D renderer is deferred until the visitor starts the quest', async ({ page }) => {
  const rendererRequests = [];
  page.on('request', (request) => {
    if (request.url().includes('GameCanvas-')) rendererRequests.push(request.url());
  });

  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Harsimrat's DevWorld/i })).toBeVisible();
  expect(rendererRequests).toHaveLength(0);

  await page.getByRole('button', { name: /START QUEST/i }).click();
  await expect.poll(() => rendererRequests.length).toBeGreaterThan(0);
  await expect(page.getByRole('heading', { name: 'THE DEVVERSE' })).toBeVisible();
});
