import { Locator, Page } from "@playwright/test";

export class LoginPage {

    readonly page: Page;
    readonly emailInputBox : Locator;
    readonly passwordInputBox: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(p: Page){
        this.page = p;
        this.emailInputBox = this.page.getByRole('textbox', { name: 'Email address *' });
        this.passwordInputBox = this.page.getByRole('textbox', { name: 'Password *' });
        this.loginButton = this.page.getByRole('button', { name: 'Login' });
        this.errorMessage = this.page.getByText('Invalid email or password');
    }

    async gotoLoginPage(){
        await this.page.goto('https://practicesoftwaretesting.com/auth/login');
    }

    async login(usernameTxt: string, passwordTxt: string){
        await this.emailInputBox.fill(usernameTxt);
        await this.passwordInputBox.fill(passwordTxt);
        await this.loginButton.click();
    }
}
