import { test, expect } from '@playwright/test';

test('Login Test', async({ page })=> {

    await page.goto('https://practicesoftwaretesting.com/');
    await page.getByRole('heading', { name: 'Combination Pliers', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Specifications', exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Add to cart', exact: true }).click();

    await expect(page.getByRole('alert', { name: 'Product added to shopping cart.', exact: true })).toBeVisible();

    await expect(page.locator('#lblCartCount')).toHaveText('1');
});
