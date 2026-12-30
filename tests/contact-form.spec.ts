import { test, expect } from "../fixtures/pages";

test('Fill the contact form and validate success message', async({ homePage, headerPage, contactPage }) => {


    await homePage.goto();
    await headerPage.clickContact();
    await expect(contactPage.contactHeading).toBeVisible();
    await contactPage.fillform('test', 'User', 'test@nothing.com');
    await contactPage.clickSend();
    await expect(contactPage.successMessage).toHaveText('Thanks for your message! We will contact you shortly.');

})
