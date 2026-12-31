import { test, expect } from "../fixtures/pages";

test.use({ storageState: 'playwright/.auth/user.json' });

test('Account page opens without login', async ({ page, accountPage }) => {
    
    await page.goto('/account');
    await expect(accountPage.myAccountHeading).toBeVisible();
})
