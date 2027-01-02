import { test, expect } from "../fixtures/pages";
import { createContact } from '../data/contact';

test('Fill the contact form and validate success message', async({ homePage, headerPage, contactPage }) => {

    const contactObj =  createContact();

    await homePage.goto();
    await headerPage.clickContact();
    await expect(contactPage.contactHeading).toBeVisible();
    await contactPage.fillform(contactObj.firstName, contactObj.lastName, contactObj.email, contactObj.message);
    await contactPage.clickSend();
    await expect(contactPage.successMessage).toHaveText('Thanks for your message! We will contact you shortly.');

})

test('Fill the contact form and validate wrong email error', async({ homePage, headerPage, contactPage }) => {

    const contactObj =  createContact({ email: 'abc' });

    await homePage.goto();
    await headerPage.clickContact();
    await expect(contactPage.contactHeading).toBeVisible();
    await contactPage.fillform(contactObj.firstName, contactObj.lastName, contactObj.email, contactObj.message);
    await contactPage.clickSend();
    await expect(contactPage.alertWrongEmail).toHaveText('Email format is invalid');

})

test('Fill the contact form and validate empty firstname error', async({ homePage, headerPage, contactPage, page }) => {

    const contactObj =  createContact({ firstName: '' });

    await homePage.goto();
    await expect(headerPage.contactButton).toBeVisible();
    const userCheck = page.waitForRequest('**/users/me');
    await headerPage.clickContact();
    await expect(contactPage.contactHeading).toBeVisible();
    await(await userCheck).response();
    await contactPage.fillform(contactObj.firstName, contactObj.lastName, contactObj.email, contactObj.message);
    await contactPage.clickSend();
    await expect(contactPage.alertFirstName).toHaveText('First name is required');

})


test('Fill the contact form and validate missing characters in message', async({ homePage, headerPage, contactPage }) => {

    const contactObj =  createContact({ message: 'A'.repeat(49) });

    await homePage.goto();
    await headerPage.clickContact();
    await expect(contactPage.contactHeading).toBeVisible();
    await contactPage.fillform(contactObj.firstName, contactObj.lastName, contactObj.email, contactObj.message);
    await contactPage.clickSend();
    await expect(contactPage.alertMessage).toHaveText('Message must be minimal 50 characters');

})
