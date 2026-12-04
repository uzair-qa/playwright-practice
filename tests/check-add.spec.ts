import { expect, test } from '../fixtures/pages';
import { searchData } from '../data/products';

for(const item of [searchData.hammer, searchData.pliers]){
    test(`For ${item.product}`, async({homePage, searchResultPage}) => {
    await homePage.goto();
    await homePage.search(item.term);
    await expect(searchResultPage.searchHeading(item.term)).toBeVisible();
    await expect(searchResultPage.searchProduct(item.product)).toBeVisible();
});
}
