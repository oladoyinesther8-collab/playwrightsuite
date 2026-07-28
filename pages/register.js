const {test, expect}= require('@playwright/test');
const { solveCaptcha } = require('../utils/captchasolver');

class RegisterPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.confirmPasswordInput = page.locator('#re_password');
        this.fullNameInput = page.locator('#full_name');
        this.emailInput = page.locator('#email_add');
        this.captchaReload = page.getByRole('img', { name: 'Refresh Captcha' });
        this.captchaImage = page.locator('#captcha');
        this.captchaText = page.locator('#captcha-form');
        this.checkbox = page.locator('#tnc_box');
        this.termsAndConditionsLink = page.getByRole('link', { name: 'Terms & Conditions' })
        this.registerButton = page.locator('#Submit'); 
        this.resetButton = page.locator('#Reset');

        // Error messages Locators
        this.usernameError = page.locator('#username_span'); 
        this.passwordError = page.locator('#password_span');
        this.confirmPasswordError = page.locator('#re_password_span');
        this.fullNameError = page.locator('#full_name_span'); 
        this.emailError = page.locator('#email_add_span');
        this.captchaError = page.locator('#captcha_span'); 
        this.checkboxError = page.locator('#tnc_span');
       // Navigation links
       this.loginLink = page.getByRole('link', { name: 'Go back to Login page' })
    }

async goto() {
await this.page.goto('https://adactinhotelapp.com/Register.php');
}

async fillCaptcha() {
const captchaword =await solveCaptcha(this.page, this.captchaImage);
await this.captchaText.fill(captchaword);
}


async fillform(data){
await this.usernameInput.fill(data.username);
await this.passwordInput.fill(data.password);
await this.confirmPasswordInput.fill(data.confirmPassword);
await this.fullNameInput.fill(data.fullname);
await this.emailInput.fill(data.email);
await this.fillCaptcha();
await this.checkbox.check();
}

async clickRegister() {
await this.registerButton.click();
}

async signup(data) {
await this.fillform(data);
await this.clickRegister();
}

async clickReset() {
await this.resetButton.click(); 
}

async expectUsernameError(text) {
await expect(this.usernameError).toBeVisible();
await expect(this.usernameError).toHaveText(text);
}

async expectPasswordError(text) {
    await expect(this.passwordError).toBeVisible();
    await expect(this.passwordError).toHaveText(text);

}
async expectConfirmPasswordError(text) {
    await expect(this.confirmPasswordError).toBeVisible();
    await expect(this.confirmPasswordError).toHaveText(text);
}

async expectFullNameError(text) {
    await expect(this.fullNameError).toBeVisible();
    await expect(this.fullNameError).toHaveText(text);
}
async expectEmailError(text) {
      await expect(this.emailError).toBeVisible({ timeout: 10000 });
     await expect(this.emailError).toHaveText(text);
  
}
async expectCaptchaError(text) {
    await expect(this.captchaError).toBeVisible();
    await expect(this.captchaError).toHaveText(text);
}
async expectCheckboxError(text) {
    await expect(this.checkboxError).toBeVisible();
    await expect(this.checkboxError).toHaveText(text);
}
 async clickCaptchaReload() {
    await expect(this.captchaReload).toBeVisible();
    await this.captchaReload.click();
}
async clickTermsAndConditions() {
    await expect(this.termsAndConditionsLink).toBeVisible();
    await this.termsAndConditionsLink.click();
}
 async clickLoginLink() {
    await expect(this.loginLink).toBeVisible();
    await this.loginLink.click();
}

}


module.exports = { RegisterPage }