import { test as setup, expect } from '../fixtures/pages';
import { credentials } from '../data/users';


setup('log in and save session', async({ loginPage, accountPage, page }) => {

    await loginPage.gotoLoginPage();
    await loginPage.login(credentials.valid.username, credentials.valid.password);
    await expect(accountPage.myAccountHeading).toBeVisible();

    await page.context().storageState({ path: 'playwright/.auth/user.json' });
});
