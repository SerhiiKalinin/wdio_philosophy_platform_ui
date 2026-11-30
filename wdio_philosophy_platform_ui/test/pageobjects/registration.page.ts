import { $ } from '@wdio/globals';

class RegistrationPage {

    public get page() {
        return $('//*[@data-testid="home-page"]');
    }
    
    public get emailInput() {
        return $('//*[@data-testid="registration-email-input"]');
    }

    public get heading() {
        return $('//*[@data-testid="home-heading"]');
    }

    public get subHeading() {
        return $('//*[@data-testid="home-tagline"]');
    }

    public get registrationInputMessage(){
        return $('//*[@data-testid="registration-cta-message"]');
    }

    public get passwordInput() {
        return $('//*[@data-testid="registration-password-input"]');
    }

    public get passwordConfirmationInput() {
        return $('//*[@data-testid="registration-password-confirmation-input"]');
    }

    public get showPasswordToggle() {
        return $('//*[@data-testid="registration-password-toggle"]');
    }

    public get showConfirmPasswordToggle() {
        return $('//*[@data-testid="registration-password-confirmation-toggle"]');
    }

    public get submitButton() {
        return $('//*[@data-testid="registration-submit"]');
    }

    public get loginPrompt() {
        return $('//*[@data-testid="registration-login-prompt"]');
    }

    public get loginLink() {
        return $('//*[@data-testid="registration-login-link"]');
    }

    public get collapsedState() {
        return $('//*[@data-testid="registration-funnel-collapsed"]');
    }

    public get expandedState() {
        return $('//*[@data-testid="registration-funnel-expanded"]');
    }

    public get quotesBlock() {
        return $('//*[@data-testid="featured-quotes"]');
    }

    public get successState() {
        return $('//*[@data-testid="registration-funnel-success"]');
    }

    public get successHeading() {
        return $('//*[@data-testid="registration-success-heading"]');
    }

    public get redirectMessage() {
        return $('//*[@data-testid="registration-success-redirect-message"]');
    }

    public get emptyEmailWarning() {
        return $('//*[@data-testid="registration-email-error-empty"]');
    }

    public get passwordWarning() {
        return $('//*[@data-testid="registration-password-error"]');
    }

    public get confirmPasswordWarning() {
        return $('//*[@data-testid="registration-password-confirmation-error"]');
    }

    public get wrongEmailWarning() {
        return $('//*[@data-testid="registration-email-error-invalid"]');
    }

}

export default new RegistrationPage();
