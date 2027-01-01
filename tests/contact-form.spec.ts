import { test, expect } from "../fixtures/pages";
import { createContact } from '../data/contact';

test('Fill the contact form and validate success message', async({ homePage, headerPage, contactPage }) => {

    const contactObj =  createContact();

    await homePage.goto();
    await headerPage.clickContact();
    await expect(contactPage.contactHeading).toBeVisible();
    await contactPage.fillform(contactObj.firstName, contactObj.lastName, contactObj.email);
    await contactPage.clickSend();
    await expect(contactPage.successMessage).toHaveText('Thanks for your message! We will contact you shortly.');

})
