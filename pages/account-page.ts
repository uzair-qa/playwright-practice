import { Locator, Page } from "@playwright/test";

export class AccountPage {

    readonly page: Page;
    readonly myAccountHeading: Locator;


    constructor(p: Page){
        this.page = p;
        this.myAccountHeading = this.page.getByRole('heading', { name: 'My account' });
    }
}
