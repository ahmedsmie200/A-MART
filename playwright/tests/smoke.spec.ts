import { test, expect } from '@playwright/test';

test.describe('Storefront smoke', () => {
  test('home page loads with the hero and main navigation', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBeLessThan(400);

    await expect(page.getByRole('heading', { level: 1 })).toContainText(/brands/i);
    for (const label of ['Products', 'Brands', 'Categories']) {
      await expect(page.getByRole('link', { name: label, exact: true }).first()).toBeVisible();
    }
  });

  test('footer links to the policy pages', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('a[href="/privacy-policy"]').first()).toBeVisible();
    await expect(page.locator('a[href="/terms-of-service"]').first()).toBeVisible();
  });

  test('an unknown route returns a 404 page', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist');
    expect(response?.status()).toBe(404);
  });
});
