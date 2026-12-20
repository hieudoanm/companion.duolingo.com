import { test, expect } from '@playwright/test';
import path from 'path';

test('page has correct title', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Duolingo Companion');
});

test('home shows the marketing hero', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'Every subject is a game.' })
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Get the app' }).first()
  ).toBeVisible();
});

test('captures marketing screenshot (1280x720)', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  await expect(page.locator('h1').first()).toBeVisible();
  await page.screenshot({
    path: path.join(__dirname, 'screenshots', 'home.png'),
  });
});
