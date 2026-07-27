const { test, expect } = require ('@playwright/test');
const { LoginPage } = require ('../pages/login');

test.describe ('Login page',() =>{

let loginpage;

test.beforeEach (async ({page}) =>{
loginpage = new LoginPage (page)
await loginpage.goto();
}) 

test('user should be able to login with a valid username and password', async ({ page }) => {
  await loginpage.login(process.env.LOGIN_USERNAME, process.env.LOGIN_PASSWORD);
  await expect(page).toHaveURL('https://adactinhotelapp.com/SearchHotel.php');
});

test (' user should not be able to login with invalid username and a valid password', async ({page}) => {
await loginpage.login(process.env.WRONG_USERNAME, process.env.LOGIN_PASSWORD);
await loginpage.expectErrorMessage('Invalid Login details or Your Password might have expired. Click here to reset your password');
})

test (' user should not be able to login with a valid username and an invalid password', async ({page}) => {
    await loginpage.login(process.env.LOGIN_USERNAME, process.env.WRONG_PASSWORD);
    await loginpage.expectErrorMessage('Invalid Login details or Your Password might have expired. Click here to reset your password');
    await loginpage.clickhere();
    await expect (page).toHaveURL('http://adactinhotelapp.com/ForgotPassword.php');
})

test ('should display proper error message when the username field is empty', async ({page}) =>{
await loginpage.passwordInput.fill(process.env.LOGIN_PASSWORD);
await loginpage.loginButton.click();
await loginpage.expectUsernameError(' Enter Username');

})

test ('should display proper error message when the password field is empty', async ({page})=>{
await loginpage.usernameInput.fill(process.env.LOGIN_USERNAME);
await loginpage.loginButton.click();
await loginpage.expectPasswordError('Enter Password')
})

test('forgotpassword link should navigate correctly', async ({page})=>{
await loginpage.clickForgotPassword();
await expect(page).toHaveURL('https://adactinhotelapp.com/ForgotPassword.php');
});

test (' click new user link works perfectly', async ({page}) =>{
await loginpage.clickNewUser();
await expect (page).toHaveURL('https://adactinhotelapp.com/Register.php');
})

test('passoword is masked when typing', async ({page})=>{
    await expect(loginpage.passwordInput).toHaveAttribute('type','password');
});




})