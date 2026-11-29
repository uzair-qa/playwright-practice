import { expect, test } from '@playwright/test';

test('Enter text in frame', async({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/iframe');
    const iframe = page.frameLocator('#mce_0_ifr');
    await expect(iframe.locator('#tinymce')).toHaveText('Your content goes here.');
    await iframe.locator('#tinymce').fill('test');
    await expect(iframe.locator('#tinymce')).toHaveText('test');
})
