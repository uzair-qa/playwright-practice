import { Locator, Page } from "@playwright/test";

export class Header {
    
    readonly page: Page;
    readonly cartQuantity: Locator;
    readonly contactButton: Locator;


    constructor(p: Page){
        this.page = p;
        this.cartQuantity = this.page.locator('[data-test="cart-quantity"]');
        this.contactButton = this.page.getByRole('link', { name: 'Contact' });
    }

    async clickContact(){
        await this.contactButton.click();
    }
}
