import { test, expect } from '../fixtures/pages';

test('API: Validate response of Pliers', async({ request }) => {
    const response = await request.get('https://api.practicesoftwaretesting.com/products/search?q=pliers');
    expect(response.status()).toBe(200);
    //console.log(await response.json());

    const body = await response.json();
    expect(body.data[0].name).toContain('Pliers');
    console.log(body.data[0].name);
})

test('Hammer test', async({ request, homePage, searchResultPage }) => {
    const response = await request.get('https://api.practicesoftwaretesting.com/products/search?q=hammer');
    expect(response.status()).toBe(200);

    const body = await response.json();
    const productName = body.data[0].name;
    console.log(productName);

    await homePage.goto();
    await homePage.search(productName);
    await expect(searchResultPage.searchHeading(productName)).toBeVisible();
    await expect(searchResultPage.searchProduct(productName)).toBeVisible();
});
