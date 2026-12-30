import { test, expect } from "../fixtures/pages";

test('Brands test', async({ request }) => {
    const response = await request.get('https://api.practicesoftwaretesting.com/brands');
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body).not.toHaveLength(0);

})


