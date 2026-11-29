import { Locator, Page } from "@playwright/test";

export class Header {
    
    readonly page: Page;
    readonly cartQuantity: Locator;


    constructor(p: Page){
        this.page = p;
        this.cartQuantity = this.page.locator('[data-test="cart-quantity"]');
    }
}
