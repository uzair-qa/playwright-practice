import {expect, test} from '@playwright/test'


test('JS alert: OK shows success message', async({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('I am a JS Alert');
        expect(dialog.type()).toBe('alert');
        await dialog.accept();
    });
    await page.getByRole('button', { name: 'Click for JS Alert' }).click();
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
})

test('JS confirm: Cancel shows', async({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('I am a JS Confirm');
        expect(dialog.type()).toBe('confirm');
        await dialog.dismiss();
    })
    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
})

test('JS prompt: typed text is shown', async({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('I am a JS prompt');
        expect(dialog.type()).toBe('prompt');
        await dialog.accept('test');
    })
    await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
    await expect(page.locator('#result')).toHaveText('You entered: test');
})
