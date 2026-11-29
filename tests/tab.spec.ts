import { expect, test } from '@playwright/test';


test('New tab opens', async({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/windows');
    const popupPromise = page.waitForEvent('popup');
    await page.getByText('Click Here').click();
    const newPage = await popupPromise;
    await expect(newPage.getByRole('heading', { name: 'New Window' })).toBeVisible();
})
