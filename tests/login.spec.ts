import { test, expect } from "../fixtures/pages";
import { credentials } from "../data/users";

test.describe('Login tests', () => {
    test.beforeEach('Open page', async ({ loginPage }) => {
        await loginPage.gotoLoginPage();
    });

    test('Valid login', { tag: '@smoke' }, async ({ loginPage, accountPage }) => {
        await loginPage.login(credentials.valid.username, credentials.valid.password);
        await expect(loginPage.page).toHaveURL('https://practicesoftwaretesting.com/account');
        await expect(accountPage.myAccountHeading).toBeVisible();
    });

    test('Wrong password', async ({ loginPage }) => {
        await loginPage.login(credentials.invalid.username, credentials.invalid.password);
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.page).toHaveURL('https://practicesoftwaretesting.com/auth/login');
    });
})
