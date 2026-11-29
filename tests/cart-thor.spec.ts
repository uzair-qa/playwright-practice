import { searchData } from '../data/products';
import { test, expect } from '../fixtures/pages';

test('Add Thor Hammer to the cart, and the cart shows 1 item', {tag: '@smoke'}, async ({ homePage, productPage, searchResultPage, headerPage }) => {
    await homePage.goto();
    await homePage.search(searchData.hammer.term);
    await expect(searchResultPage.searchHeading(searchData.hammer.term)).toBeVisible();

    await homePage.clickProduct(searchData.hammer.product);
    await expect(productPage.productSpecificationText).toBeVisible();

    await productPage.addToCart();
    await expect(headerPage.cartQuantity).toHaveText('1');

});
