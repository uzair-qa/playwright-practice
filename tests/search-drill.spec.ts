import { beforeEach } from "node:test";
import { test, expect } from "../fixtures/pages";


test.describe('', () => {

    test.beforeEach(async({ homePage }) => {
        await homePage.goto();
    });

    test('Search Saw test', async({ homePage, searchResultPage }) => {
        await homePage.search('saw');
        await expect(searchResultPage.searchHeading('saw')).toBeVisible();
        await expect(
            searchResultPage.productNames.filter({hasText: /saw/i}).first()
        ).toBeVisible();
    });

    test('search xyz123', async({ homePage, searchResultPage }) => {
        await homePage.search('xyz');
        await expect(searchResultPage.productNames).toHaveCount(0);
        await expect(homePage.page.getByText('There are no products found.')).toBeVisible();
    })
})
