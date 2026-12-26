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
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Harsimrat's DevWorld/i })).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);

  await page.getByRole('button', { name: /START QUEST/i }).click();
  await expect(page.getByRole('heading', { name: 'THE DEVVERSE' })).toBeVisible();
  await expect(page.locator('canvas')).toBeVisible();
});

test('every portfolio landmark updates exploration progress', async ({ page, isMobile }) => {
  test.setTimeout(60_000);
  const sections = ['ABOUT', 'EXPERIENCE', 'SKILLS', 'PROJECTS', 'TROPHIES', 'BOOKS', 'DEV LOG', 'CONTACT'];
  await page.goto('/');
  await page.getByRole('button', { name: /START QUEST/i }).click();

  const progress = page.getByRole('progressbar', { name: 'Landmarks discovered' });
  await expect(progress).toHaveAttribute('aria-valuenow', '0');

  for (const [index, section] of sections.entries()) {
    if (isMobile) {
      await page.getByRole('button', { name: 'Toggle menu' }).click();
      await page.locator('.mobile-menu').getByRole('button', { name: section, exact: true }).click({ force: true });
    } else {
      await page.getByRole('navigation', { name: 'Portfolio sections' }).getByRole('button', { name: section, exact: true }).click();
    }

    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(progress).toHaveAttribute('aria-valuenow', String(index + 1));
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
  }

  await expect(page.getByText('QUEST COMPLETE', { exact: true })).toBeVisible();
  await expect(page.getByText('World discovered', { exact: true })).toBeVisible();
});



test('portfolio navigation remains usable if the 3D renderer fails to load', async ({ page, isMobile }) => {
  await page.route('**/assets/GameCanvas-*.js', (route) => route.abort());
  await page.goto('/');
  await page.getByRole('button', { name: /START QUEST/i }).click();

  await expect(page.getByRole('alert')).toContainText("THE 3D WORLD COULDN'T LOAD");
  if (isMobile) {
    await page.getByRole('button', { name: 'Toggle menu' }).click();
    await page.locator('.mobile-menu').getByRole('button', { name: 'ABOUT', exact: true }).click();
  } else {
    await page.getByRole('navigation', { name: 'Portfolio sections' }).getByRole('button', { name: 'ABOUT', exact: true }).click();
  }
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'The person behind the keyboard' })).toBeVisible();
});

test('movement keys stay browser-scroll-safe while a panel pauses the world', async ({ page, isMobile }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /START QUEST/i }).click();
  await expect(page.locator('canvas')).toBeVisible();

  if (isMobile) {
    await page.getByRole('button', { name: 'Toggle menu' }).click();
    await page.locator('.mobile-menu').getByRole('button', { name: 'ABOUT', exact: true }).click();
  } else {
    await page.getByRole('navigation', { name: 'Portfolio sections' }).getByRole('button', { name: 'ABOUT', exact: true }).click();
  }
  await expect(page.getByRole('dialog')).toBeVisible();

  await page.evaluate(() => {
    window.__spaceDefaultPrevented = false;
    window.addEventListener('keydown', (event) => {
      if (event.code === 'Space') window.__spaceDefaultPrevented = event.defaultPrevented;
    }, { once: true });
  });
  await page.keyboard.press('Space');
  const prevented = await page.evaluate(() => window.__spaceDefaultPrevented);
  expect(prevented).toBe(true);
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('mobile exploration controls expose accessible labels', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile controls are only rendered in the mobile layout.');
  await page.goto('/');
  await page.getByRole('button', { name: /START QUEST/i }).click();

  for (const label of ['Move forward', 'Move left', 'Move right', 'Move backward', 'Jump', 'Lie down or stand up', 'Shoot web']) {
    await expect(page.getByRole('button', { name: label })).toBeVisible();
  }
});
