import RegistrationPage from '../pageobjects/registration.page.js';
import allureReporter from '@wdio/allure-reporter';

class RegistrationHelper {
    /** Create an address unique to this run and suitable for reuse across a user story. */
    public createUniqueEmail(): string {
        return `ui${Date.now()}@example.com`;
    }

    /** Submit a valid registration using the registration page object locators. */
    public async submitValidRegistration(email: string, password: string): Promise<void> {
        await RegistrationPage.emailInput.setValue(email);
        await RegistrationPage.passwordInput.setValue(password);
        await RegistrationPage.passwordConfirmationInput.setValue(password);
        await RegistrationPage.submitButton.click();
        allureReporter.addStep(`LOG: User submitted the registration form with valid credentials`);
    }

    public async submitInvalidRegistration(email: string, password: string, confirmPassword: string = password): Promise<void> {
        await RegistrationPage.emailInput.setValue(email);
        await RegistrationPage.passwordInput.setValue(password);
        await RegistrationPage.passwordConfirmationInput.setValue(confirmPassword);
        await RegistrationPage.submitButton.click();
        allureReporter.addStep(`LOG: User submitted the registration form with invalid credentials`);
    }

    public async togglePasswordVisibility(button: ChainablePromiseElement, visible: boolean): Promise<void> {
        await expect(button).toBeDisplayed();
        allureReporter.addStep(`LOG: Password toggle button is displayed`);
        await expect(button).toHaveAttribute('aria-pressed', visible ? 'false' : 'true');
        await button.click();
        await expect(button).toHaveAttribute('aria-pressed', visible ? 'true' : 'false');
        allureReporter.addStep(`LOG: Password visibility is ${visible ? 'enabled' : 'disabled'}`);
    }
}

export default new RegistrationHelper();
