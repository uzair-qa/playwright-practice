import { test, expect } from "../fixtures/pages";

test.describe('Search', () => {
    test.beforeEach(async ({ homePage }) => {
        await homePage.goto();
    })

    test('Search saw', async ({ homePage, searchResultPage }) => {
        await homePage.search('saw');
        await expect(searchResultPage.searchHeading('saw')).toBeVisible();
        await expect(searchResultPage.productNames).not.toHaveCount(0);
        await expect(
            searchResultPage.productNames.filter({ hasText: /saw/i }).first()
        ).toBeVisible();
    });

    test('Unknown term shows no results', async ({ homePage, searchResultPage }) => {
        await homePage.search('xyz123');
        await expect(searchResultPage.searchHeading('xyz123')).toBeVisible();
        await expect(searchResultPage.noProduct).toBeVisible();
        await expect(searchResultPage.productNames).toHaveCount(0);
    });
});
