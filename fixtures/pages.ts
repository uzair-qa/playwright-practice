import { test as base } from '@playwright/test';
import { HomePage } from '../pages/home-page';
import { ProductPage } from '../pages/product-page';
import { SearchResultPage } from '../pages/search-results-page';
import { Header } from '../pages/header';
import { ContactPage } from '../pages/contact-page';
import { LoginPage } from '../pages/login-page';
import { AccountPage } from '../pages/account-page';


export const test = base.extend<{ homePage: HomePage; productPage: ProductPage; searchResultPage: SearchResultPage; headerPage: Header; contactPage: ContactPage; loginPage: LoginPage; accountPage: AccountPage }>({

    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await use(homePage);
    },

    productPage: async ({ page }, use) => {
        const productPage = new ProductPage(page);
        await use(productPage);
    },

    searchResultPage:  async({ page }, use) => {
        const searchResultsPage = new SearchResultPage(page);
        await use(searchResultsPage);
    },

    headerPage: async({ page }, use) => {
        const headerPage = new Header(page);
        await use(headerPage);
    },

    contactPage: async({ page }, use) => {
        const contactPage = new ContactPage(page);
        await use(contactPage);
    },

    loginPage: async({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },

    accountPage: async({ page }, use) => {
        const accountPage = new AccountPage(page);
        await use(accountPage);
    }

});
export { expect } from '@playwright/test';
