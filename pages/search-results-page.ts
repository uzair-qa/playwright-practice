import { Locator, Page } from '@playwright/test';


export class SearchResultPage {
    readonly page : Page;
    readonly productNames: Locator;


    constructor(p : Page){
        this.page = p;
        this.productNames = this.page.locator('[data-test="product-name"]');
    }

    searchHeading(term: string) : Locator {
        return this.page.getByRole('heading', { name: `Searched for: ${term}` });
    }

    searchProduct(product: string): Locator {
        return this.page.getByRole('heading', { name: `${product}` });
    }
}
