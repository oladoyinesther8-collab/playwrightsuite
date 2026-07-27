const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../pages/register');
const { generateUserData } = require('../utils/data');
const { cleanupWorker } = require('../utils/captchasolver');

test.describe ('Register page', () =>{
let registerPage;

test.beforeEach (async ({page}) =>{
  registerPage = new RegisterPage (page);
  await registerPage.goto();
});

test.afterEach(async () => {
  await cleanupWorker();
});

test ('user should be able to register with vaid details', async ({page}) =>{
 const userData = generateUserData();
 await registerPage.signup(userData);
 await expect(page).toHaveURL('https://adactinhotelapp.com/Register.php');
}, { retries: 2 }); 

test ('user should not be able to login when all required fields are empty', async ({page}) =>{
await registerPage.clickRegister();
await registerPage.expectUsernameError('Username is Empty');
await registerPage.expectPasswordError('Password is Empty');
await registerPage.expectConfirmPasswordError('Confirm Password is Empty');
await registerPage.expectFullNameError('Full Name is Empty');
await registerPage.expectEmailError('Email Address is Empty');
await registerPage.expectCaptchaError('Captcha is Empty');
await registerPage.expectCheckboxError('You must agree to Terms and Conditions');
});

test ('user should not be able to login with an invalid username',async ({page}) =>{
  const userData = generateUserData({username: 'Esther2@'});
  await registerPage.signup(userData);
  await registerPage.expectUsernameError('Only Alpha Numeric characters are allowed'); 
});


test (' user should not be able to login when username is duplicate', async ({page}) =>{
  const userData= generateUserData({username: process.env.DUPLICATE_USERNAME});
  await registerPage.signup(userData);
await registerPage.expectUsernameError('This username is alredy available');
});

test ('user should not be able to login when the email is duplicate', async ({page}) =>{
  const userData = generateUserData({email: process.env.DUPLICATE_EMAIL});
 await registerPage.signup(userData);
 await registerPage.expectEmailError('Email address is already in use');
}); 

test ('users should not be able to login when the password and confirm password do not match', async ({page}) =>{
const userData = generateUserData({confirmPassword: process.env.WRONG_PASSWORD});
await registerPage.signup(userData);
await registerPage.expectConfirmPasswordError('Passwords Do Not Match');
});

test('user should not be able to register when username is less than 8 characters', async ({page}) =>{
  const userData = generateUserData({username:process.env.SHORT_USERNAME});
  await registerPage.signup(userData);
  await registerPage.expectUsernameError('Username must contain minimum 8 characters');
});

test ('user should not be able to register when the password is less than 6 characters', async ({page}) =>{
  const userData = generateUserData({password: process.env.SHORT_PASSWORD});
  await registerPage.signup(userData);
  await registerPage.expectPasswordError('Password must contain minimum 6 characters');
});

test ('verify that register button is disabled when email is invalid', async ({page}) =>{
  const userData = generateUserData({email: process.env.INVALID_EMAIL});
  await registerPage.fillform(userData);
  await expect(registerPage.registerButton).toBeDisabled();
});

test ('user should not be able to register when the captcha is invalid', async ({page}) =>{
  const userData = generateUserData();
  await registerPage.usernameInput.fill(userData.username);
  await registerPage.passwordInput.fill(userData.password);
  await registerPage.confirmPasswordInput.fill(userData.confirmPassword);
  await registerPage.fullNameInput.fill(userData.fullname);
  await registerPage.emailInput.fill(userData.email);
  await registerPage.captchaText.fill(process.env.WRONG_CAPTCHA);
  await registerPage.checkbox.check();
  await registerPage.clickRegister();
  await registerPage.expectCaptchaError('Captcha is Invalid');
});
test ('captacha is reloaded when the captch reload button is clicked', async ({page}) =>{
  await registerPage.clickCaptchaReload();
});

test ('verify that the password is masked when typing', async ({page}) =>{
  await expect(registerPage.passwordInput).toHaveAttribute('type','password');
  await expect(registerPage.confirmPasswordInput).toHaveAttribute('type','password');
});

test ('verify that terms and conditions link is clickable', async ({page}) =>{
  await registerPage.clickTermsAndConditions();
});

test('verify that login link is clickable', async ({page}) =>{
  await registerPage.clickLoginLink();
  await expect(page).toHaveURL('https://adactinhotelapp.com/index.php');
});
});
