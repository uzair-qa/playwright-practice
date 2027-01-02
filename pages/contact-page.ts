import { Locator, Page } from "@playwright/test";


export class ContactPage{
    readonly page: Page;
    readonly contactHeading: Locator;

    readonly firstNameTxt : Locator;
    readonly lastNameTxt : Locator;
    readonly emailAddressTxt: Locator;
    readonly subjectDropDown: Locator;
    readonly messageTxt: Locator;

    readonly sendButton: Locator;
    readonly alertFirstName: Locator;
    readonly alertWrongEmail: Locator;
    readonly alertMessage: Locator;

    readonly successMessage: Locator;


    constructor(p: Page){
        this.page = p;
        this.contactHeading = this.page.getByRole('heading', { name: 'Contact' });

        this.firstNameTxt = this.page.getByRole('textbox', { name: 'First name' , exact: true});
        this.lastNameTxt = this.page.getByRole('textbox', { name: 'Last name' });
        this.emailAddressTxt = this.page.getByRole('textbox', { name: 'Email address' });
        this.subjectDropDown = this.page.locator('[data-test="subject"]');
        this.messageTxt = this.page.locator('#message');

        this.sendButton = this.page.getByRole('button', { name: 'Send' });
        this.alertFirstName = this.page.getByText('First name is required');
        this.alertWrongEmail = this.page.getByText('Email format is invalid');
        this.alertMessage = this.page.getByText('Message must be minimal 50 characters');
        this.successMessage = this.page.locator('.alert');
    }

    //=============================================================

    async clickSend() {
        await this.sendButton.click();
    }

    async waitForUrl(){
        await this.page.waitForURL(/contact/);
    }

    async fillform(firstName: string, lastName: string, email: string, message: string){
        await this.firstNameTxt.fill(firstName);
        await this.lastNameTxt.fill(lastName);
        await this.emailAddressTxt.fill(email);
        await this.subjectDropDown.selectOption('Webmaster');
        await this.messageTxt.fill(message);
    }

}
