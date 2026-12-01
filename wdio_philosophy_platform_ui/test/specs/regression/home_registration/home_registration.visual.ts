import browserHelper from '../../../helpers/browser.helper.js';
import commonHelper from '../../../helpers/common.helper.js';
import {pages} from '../../../pages.js';
import {heading} from '../../../constants/registration.constants.ts';
import {subHeading} from '../../../constants/registration.constants.ts';
import {registrationInputMessage} from '../../../constants/registration.constants.ts';
import registrationPage from '../../../pageobjects/registration.page.ts';

describe('Guest Home Registration - Visual Verifications - Regression', () => {

    before(async () => {
        await browserHelper.goToPage(pages.homepage);
        await commonHelper.verifyDisplayed(registrationPage.page);
    });

    after(async () => {
        await browserHelper.clearSession();
    });

    it('Page header “Explore ideas. Discover yourself.” is displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.heading);
    });

    it('Page header text matches exactly “Explore ideas. Discover yourself.”.', async () => {
        await commonHelper.verifyElementHasText(registrationPage.heading, heading);
    });

    it('Page sub-header “A place to learn, share and discuss philosophy.” is displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.subHeading);
    });

    it('Page sub-header text matches exactly “A place to learn, share and discuss philosophy.”', async () => {
        await commonHelper.verifyElementHasText(registrationPage.subHeading, subHeading);
    });

    it('A stylized email input field is displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.emailInput);
    });

    it('“Become a student and discover the truth” text is displayed beyond the stylized email input.”', async () => {
        await commonHelper.verifyElementHasText(registrationPage.registrationInputMessage, registrationInputMessage);
    });

    it('Password input field is not displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.passwordInput, false);
    });

    it('Confirm password input field is not displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.passwordConfirmationInput, false);
    });

    it('“Begin the journey” button is not displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.submitButton, false);
    });

    it('Login prompt text is not displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.loginPrompt, false);
    });

    it('Log in link is not displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.loginPrompt, false);
    });

    it('Block of quotes is displayed.', async () => {
        await commonHelper.verifyDisplayed(registrationPage.quotesBlock);
    });
});

