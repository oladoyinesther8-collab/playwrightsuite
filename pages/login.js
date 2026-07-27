const {test, expect} = require('@playwright/test')
class LoginPage {

constructor(page) {

this.page = page;
this.usernameInput = page.locator('#username');
this.passwordInput = page.locator('#password');
this.loginButton =   page.locator('#login');

// error messages locator
this.generalError =  page.getByText('Invalid Login details or Your Password might have expired. Click here to reset your password', { exact: true });
this.usernameError = page.locator ('#username_span');
this.passwordError = page.locator ('#password_span');
// other links
this.forgotPassword = page.getByRole('link', { name: 'Forgot Password?' });
this.clickHere = page.getByRole('link', { name: 'Click here' });
this.newUser = page.getByRole('link', { name: 'New User Register Here' });
}

async goto() {
  await this.page.goto('https://adactinhotelapp.com/',
   {waitUntil: 'domcontentloaded', // less strict than 'load' — just waits for HTML, not every asset
    timeout: 30000})
}

async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
}
 async expectErrorMessage(text) {
 await expect(this.generalError).toHaveText(text);
 await expect(this.generalError).toBeVisible();
 }

 async expectUsernameError(text) {
await expect(this.usernameError).toBeVisible();
await expect(this.usernameError).toHaveText(text);
 }
async expectPasswordError(text) {
await expect(this.passwordError).toBeVisible();
await expect(this.passwordError).toHaveText(text);
}

async clickForgotPassword() {
await expect (this.forgotPassword).toBeVisible();
await expect (this.forgotPassword).toBeEnabled();
await this.forgotPassword.click();
}

async clickhere() {
await expect (this.clickHere).toBeVisible();
  await this.clickHere.click()
}

async clickNewUser() {
  await expect(this.newUser).toBeVisible();
  await this.newUser.click();
}









}
module.exports = { LoginPage };