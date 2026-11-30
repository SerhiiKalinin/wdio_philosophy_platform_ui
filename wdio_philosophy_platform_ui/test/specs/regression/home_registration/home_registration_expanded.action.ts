import browserHelper from '../../../helpers/browser.helper.js';
import commonHelper from '../../../helpers/common.helper.js';
import {pages} from '../../../pages.js';
import registrationPage from '../../../pageobjects/registration.page.ts';
import registrationHelper from '../../../helpers/registration.helper.ts';
import {registrationPassword} from '../../../constants/registration.constants.ts';
import {shortPassword} from '../../../constants/registration.constants.ts';
import {wrongEmail} from '../../../constants/registration.constants.ts';
import {shortPasswordWarning} from '../../../constants/registration.constants.ts';
import {emptyPasswordWarning} from '../../../constants/registration.constants.ts';
import {emptyConfirmationPassword} from '../../../constants/registration.constants.ts';
import {passwordMismatchWarning} from '../../../constants/registration.constants.ts';

describe('Guest Home Registration Form Expanded - Visual Verifications - Regression', () => {

    const studentEmail = registrationHelper.createUniqueEmail();
    beforeEach(async () => {
        await browserHelper.goToPage(pages.homepage);
        await commonHelper.clickDisplayedButton(registrationPage.emailInput);
        await commonHelper.verifyDisplayed(registrationPage.expandedState);
    });

    afterEach(async () => {
        await browserHelper.clearSession();
    });

    it('Clicking the ‘Log in’ link navigates the user to the /login page.', async () => {
        await commonHelper.clickAndVerifyRedirect(registrationPage.loginLink, pages.login);
    });

    it('The “Email is required” warning is displayed when clicking the “Begin the Journey” button with the email input field empty.', async () => {
        await commonHelper.clickDisplayedButton(registrationPage.submitButton);
        await commonHelper.verifyDisplayed(registrationPage.emptyEmailWarning);
    });

    it('The “Password is required” warning is displayed when clicking the “Begin the Journey” button with the password input field empty.', async () => {
        await commonHelper.clickDisplayedButton(registrationPage.submitButton);
        await commonHelper.verifyElementHasText(registrationPage.passwordWarning, emptyPasswordWarning);
    });

    it('The “Password confirmation is required” warning is displayed when clicking the “Begin the Journey” button with the password confirmation input field empty.', async () => {
        await commonHelper.clickDisplayedButton(registrationPage.submitButton);
        await commonHelper.verifyElementHasText(registrationPage.confirmPasswordWarning, emptyConfirmationPassword);
    });

    it('The guest remains on the homepage when clicking the “Begin the Journey” button with all input fields left empty.', async () => {
        await commonHelper.clickAndVerifyRedirect(registrationPage.submitButton, pages.homepage);
        await commonHelper.verifyDisplayed(registrationPage.page);
    });

    it('“The password field must be at least 12 characters.” warning is displayed when clicking the ‘Begin the Journey’ button with a password shorter than 12 characters.', async () => {
        await registrationHelper.submitInvalidRegistration(studentEmail, shortPassword);
        await commonHelper.verifyElementHasText(registrationPage.passwordWarning, shortPasswordWarning);
    });

    it('“Please enter a valid email address.” warning is displayed when clicking the “Begin the Journey” button with an invalid email address in the email input field.', async () => {
        await registrationHelper.submitInvalidRegistration(wrongEmail, registrationPassword);
        await commonHelper.verifyDisplayed(registrationPage.wrongEmailWarning);
    });

    it('“The password field confirmation does not match.” warning is displayed when clicking the “Begin the Journey” button with different values in the password and password confirmation input fields.', async () => {
        await registrationHelper.submitInvalidRegistration(studentEmail, registrationPassword, shortPassword);
        await commonHelper.verifyElementHasText(registrationPage.confirmPasswordWarning, passwordMismatchWarning);
    });
});

