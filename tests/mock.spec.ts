import { test, expect } from '../fixtures/pages';

test('Mock Hammer test', async({ page, homePage }) => {

    await page.route('**/products*', async route => {
        await route.fulfill({
      status: 200,
      json: {
        current_page: 1, from: 1, last_page: 1, per_page: 9, to: 1, total: 1,
        data: [{
          id: '01FAKE', name: 'Mocked Hammer', description: 'fake', price: 1.23,
          is_location_offer: false, is_rental: false, co2_rating: 'D', in_stock: true, is_eco_friendly: false,
          product_image: { id: 'img1', file_name: 'hammer01.avif', title: 'Hammer', by_name: '', by_url: '', source_name: '', source_url: '' },
          category: { id: 'c1', name: 'Hammer', slug: 'hammer' },
          brand: { id: 'b1', name: 'ForgeFlex Tools' },
        }],
      },
    });
  });

        await homePage.goto();

        await expect(page.getByText('Mocked Hammer')).toBeVisible();

});

test('Mock 2 products test', async({ page, homePage }) => {

    await page.route('**/products*', async route => {
        await route.fulfill({
      status: 200,
      json: {
        current_page: 1, from: 1, last_page: 1, per_page: 9, to: 2, total: 2,
        data: [{
          id: '01FAKE', name: 'Alpha Test', description: 'fake', price: 1.23,
          is_location_offer: false, is_rental: false, co2_rating: 'D', in_stock: true, is_eco_friendly: false,
          product_image: { id: 'img1', file_name: 'hammer01.avif', title: 'Hammer', by_name: '', by_url: '', source_name: '', source_url: '' },
          category: { id: 'c1', name: 'Hammer', slug: 'hammer' },
          brand: { id: 'b1', name: 'ForgeFlex Tools' },
        },
        {
          id: '02FAKE', name: 'Beta Test', description: 'fake', price: 1.23,
          is_location_offer: false, is_rental: false, co2_rating: 'D', in_stock: true, is_eco_friendly: false,
          product_image: { id: 'img1', file_name: 'hammer01.avif', title: 'Hammer', by_name: '', by_url: '', source_name: '', source_url: '' },
          category: { id: 'c1', name: 'Hammer', slug: 'hammer' },
          brand: { id: 'b1', name: 'ForgeFlex Tools' },
        }]
      },
    });
  });

        await homePage.goto();

        await expect(page.getByText('Alpha Test')).toBeVisible();
        await expect(page.getByText('Beta Test')).toBeVisible();
        await expect(page.getByText('Combination Pliers')).not.toBeVisible();
});
    
