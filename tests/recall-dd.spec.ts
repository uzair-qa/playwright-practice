import { expect, test } from '../fixtures/pages'
import { searchData } from '../data/products';

for(const item of [searchData.pliers, searchData.hammer]){
    test(`test for ${item.term}`, async({ page, homePage })=>{
        await homePage.goto();
        await homePage.search(item.term);
        await expect(page.getByRole('heading', { name: `Searched for: ${item.term}` })).toBeVisible();
        await expect(page.getByRole('heading', { name: `${item.product}` })).toBeVisible();
    })
}
