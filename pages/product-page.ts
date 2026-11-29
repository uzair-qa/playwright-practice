import { Locator, Page } from "@playwright/test";


export class ProductPage {

    readonly page: Page;
    readonly addToCartButton : Locator;
    readonly productSpecificationText : Locator;

    constructor(p: Page){
        this.page = p;
        this.addToCartButton = this.page.getByRole('button', { name: 'Add to cart' });
        this.productSpecificationText = this.page.getByRole('heading', { name: 'Specifications', exact: true });
    }

    async addToCart(){
        await this.addToCartButton.click();
    }

}
