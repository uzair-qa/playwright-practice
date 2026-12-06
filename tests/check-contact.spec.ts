import { request } from '@playwright/test';
import { expect, test } from '../fixtures/pages';

test.beforeEach('Setup', async ({ page, homePage, headerPage, contactPage }) => {

    await homePage.goto();
    await headerPage.clickContact();
    await contactPage.waitForUrl();
})

test('Contact page opens from the top menu and shows its heading', async ({ page, contactPage }) => {

    await expect(page).toHaveURL(/contact/);
    await expect(contactPage.contactHeading).toHaveText('Contact');
})

test('Submitting the contact form empty shows validation errors.', async ({ contactPage }) => {

    await contactPage.clickSend();
    await expect(contactPage.alertFirstName).toBeVisible();
})
