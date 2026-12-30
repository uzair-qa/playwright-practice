import { test, expect } from '../fixtures/pages';

test('mystery 1', async ({ homePage, searchResultPage }) => {
    await homePage.goto();
    await homePage.searchBox.fill('pliers');
    await expect(searchResultPage.searchHeading('pliers')).toBeVisible();
});

test('mystery 2', async ({ page, homePage }) => {
    await homePage.goto();
    await homePage.search('xyz123');
    await expect(page.getByText('No results found')).toBeVisible();
});

test('mystery 3', async ({ page, homePage }) => {
    await page.route(/api\.practicesoftwaretesting\.com\/products/, route => route.fulfill({ status: 500 }));
    await homePage.goto();
    await expect(page.getByText('Combination Pliers')).toBeVisible();
});
