import {expect, test} from '@playwright/test'


test('JS confirm: Successfully clicked', async({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    page.once('dialog', async dialog => {
        console.log(dialog.message());
        console.log(dialog.type());
        await dialog.accept();
    });
    await page.getByRole('button', { name: 'Click for JS Alert' }).click();
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
})

test('JS confirm: Cancel shows', async({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    page.once('dialog', async dialog => {
        console.log(dialog.message());
        console.log(dialog.type());
        await dialog.dismiss();
    })
    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
})

test('JS alert: OK shows success message', async({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    page.once('dialog', async dialog => {
        console.log(dialog.message());
        console.log(dialog.type());
        await dialog.accept('test');
    })
    await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
    await expect(page.locator('#result')).toHaveText('You entered: test');
})
