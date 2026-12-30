import { test, expect } from "../fixtures/pages";

test('Empty list', async({ page, homePage, searchResultPage }) => {
    
    await page.route('**/products*', async route => {
        await route.fulfill({
            status: 200,
            json: {
                current_page: 1, from: 1, last_page: 1, per_page: 9, to: 2, total: 2,
                data: []
            },
        });
    });

    await homePage.goto();
    await expect(searchResultPage.noProduct).toBeVisible();
    await expect(searchResultPage.productNames).toHaveCount(0);
})
