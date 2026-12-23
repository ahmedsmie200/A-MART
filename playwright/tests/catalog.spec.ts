import { test, expect } from '@playwright/test';

test.describe('Catalog', () => {
  test('product listing renders products with prices', async ({ page }) => {
    await page.goto('/products');

    const productLinks = page.locator('a[href^="/products/"]');
    await expect(productLinks.first()).toBeVisible();
    expect(await productLinks.count()).toBeGreaterThan(10);
    await expect(page.getByText(/EGP/).first()).toBeVisible();
  });

  test('opening a product shows its details', async ({ page }) => {
    await page.goto('/products');

    await page.locator('a[href^="/products/"]').first().click();

    await expect(page).toHaveURL(/\/products\/.+/);
    await expect(page.getByText(/EGP/).first()).toBeVisible();
  });

  test('categories page lists categories', async ({ page }) => {
    await page.goto('/categories');

    await expect(page.getByRole('heading', { name: /categories/i }).first()).toBeVisible();
    const categoryLinks = page.locator('a[href^="/categories/"]');
    await expect(categoryLinks.first()).toBeVisible();
    expect(await categoryLinks.count()).toBeGreaterThan(5);
  });

  test('brands page lists brands', async ({ page }) => {
    await page.goto('/brands');

    await expect(page.getByRole('heading', { name: /brands/i }).first()).toBeVisible();
    const brandLinks = page.locator('a[href^="/brands/"]');
    await expect(brandLinks.first()).toBeVisible();
    expect(await brandLinks.count()).toBeGreaterThan(5);
  });
});
