import browserHelper from '../../../helpers/browser.helper.js';
import commonHelper from '../../../helpers/common.helper.js';
import {pages} from '../../../pages.js';
import registrationPage from '../../../pageobjects/registration.page.ts';

describe('Guest Home Registration - Action Verifications - Regression', () => {

    beforeEach(async () => {
        await browserHelper.goToPage(pages.homepage);
        await commonHelper.verifyDisplayed(registrationPage.collapsedState);
    });

    after(async () => {
        await browserHelper.clearSession();
    });

    it('The registration form switches to its expanded state when the email input field is clicked.', async () => {
        await commonHelper.clickDisplayedButton(registrationPage.emailInput);
        await commonHelper.verifyDisplayed(registrationPage.expandedState);
        await commonHelper.verifyDisplayed(registrationPage.collapsedState, false);
    });

    it('The email input field receives focus on click.', async () => {
        await commonHelper.verifyElementReceivesFocusOnClick(registrationPage.emailInput);
    });

});

