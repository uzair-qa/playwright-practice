import { Locator, Page } from "@playwright/test";


export class ContactPage{
    readonly page: Page;
    readonly contactHeading: Locator;
    readonly sendButton: Locator;
    readonly alertFirstName: Locator;


    constructor(p: Page){
        this.page = p;
        this.contactHeading = this.page.getByRole('heading', { name: 'Contact' });
        this.sendButton = this.page.getByRole('button', { name: 'Send' });
        this.alertFirstName = this.page.getByText('First name is required');
    }

    async clickSend() {
        await this.sendButton.click();
    }

    async waitForUrl(){
        await this.page.waitForURL(/contact/);
    }

}
