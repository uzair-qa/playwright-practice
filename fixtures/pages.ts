import { test as base } from '@playwright/test';
import { HomePage } from '../pages/home-page';
import { ProductPage } from '../pages/product-page';
import { SearchResultPage } from '../pages/search-results-page';
import { Header } from '../pages/header';
import { ContactPage } from '../pages/contact-page';


export const test = base.extend<{ homePage: HomePage; productPage: ProductPage; searchResultPage: SearchResultPage; headerPage: Header; contactPage: ContactPage }>({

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
    }

});
export { expect } from '@playwright/test';
