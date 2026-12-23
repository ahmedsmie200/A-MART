import { test, expect } from '@playwright/test';

test.describe('Access control and forms', () => {
  test('cart sends a signed-out visitor to the login page', async ({ page }) => {
    await page.goto('/cart');

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole('heading', { name: /welcome back/i })).toBeVisible();
  });

  test('login form shows validation errors on an empty submit', async ({ page }) => {
    await page.goto('/login');

    await page.getByRole('button', { name: /sign in to account/i }).click();

    await expect(page.getByText(/invalid email/i)).toBeVisible();
    await expect(page.getByText(/password is required/i)).toBeVisible();
  });

  test('wishlist shows its empty state for a signed-out visitor', async ({ page }) => {
    await page.goto('/wishlist');

    await expect(page.getByText(/your wishlist is empty/i)).toBeVisible();
  });
});
