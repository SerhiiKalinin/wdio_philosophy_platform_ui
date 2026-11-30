import browserHelper from '../../../helpers/browser.helper.js';
import commonHelper from '../../../helpers/common.helper.js';
import {pages} from '../../../pages.js';
import {loginPrompt} from '../../../constants/registration.constants.ts';
import registrationPage from '../../../pageobjects/registration.page.ts';

describe('Guest Home Registration Form Expanded - Visual Verifications - Regression', () => {

    before(async () => {
        await browserHelper.goToPage(pages.homepage);
        await commonHelper.clickDisplayedButton(registrationPage.emailInput);
        await commonHelper.verifyDisplayed(registrationPage.expandedState);
    });

    after(async () => {
        await browserHelper.clearSession();
    });

    it('Page header “Explore ideas. Discover yourself.” is displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.heading);
    });

    it('Page sub-header “A place to learn, share and discuss philosophy.” is displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.subHeading);
    });

    it('Email input field is displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.emailInput);
    });

    it('Password input filed is displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.passwordInput);
    });

    it('Confirm password input field is displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.passwordConfirmationInput);
    });

    it('“Become a student and discover the truth” text is not displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.registrationInputMessage, false);
    });

    it('Show password toggle is displayed on the password input.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.showPasswordToggle);
    });

    it('Show password toggle is displayed on the confirm password input.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.showConfirmPasswordToggle);
    });

    it('“Begin the journey” button is displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.submitButton);
    });

    it('Login prompt text is displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.loginPrompt);
    });

    it('Login prompt text matches exactly “Already have an account?” text.', async () => {
        await commonHelper.verifyElementStartsWithText(registrationPage.loginPrompt, loginPrompt);
    });

    it('Log in link is displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.loginPrompt);
    });

    it('Block of quotes is displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.quotesBlock);
    });
});

