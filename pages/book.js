const {test, expect} = require('@playwright/test');
class BookingPage {
constructor(page){
this.page = page;
this.firstName = page.locator('#first_name');
this.lastName = page.locator('#last_name');
this.billingAddress = page.locator('#address');
this.creditCardNo = page.locator('#cc_num');
this.creditCardType = page.locator('#cc_type');
this.selectMonth = page.locator ('#cc_exp_month');
this.selectYear = page.locator ('#cc_exp_year'); 
this.ccvNumber = page.locator ('#cc_cvv');
this.bookNow = page.locator ('#book_now');
this.cancel = page.locator ('#cancel');

// error messages 
this.firstNameError = page.getByText('Please Enter your First Name', { exact: true });
this.lastNameError = page.getByText('Please Enter you Last Name', { exact: true });
this.billingAddressError = page.getByText('Please Enter your Address', { exact: true });
this.creditCardError = page.getByText('Please Enter your 16 Digit Credit Card Number', { exact: true });
this.creditCardTypeError = page.getByText('Please Select your Credit Card Type', { exact: true });
this.expiryMonthError = page.getByText('Please Select your Credit Card Expiry Month', { exact: true });
this.cvvNumberError = page.getByText('Please Enter your Credit Card CVV Number', { exact: true })
this.expiryYearError = page.getByText('Please Select your Credit Card Expiry Year', { exact: true });
}
async goto(){
await this.page.goto('https://adactinhotelapp.com/BookHotel.php');
}
async fillForm(data){
await this.firstName.fill(data.firstName);
await this.lastName.fill(data.lastName);
await this.billingAddress.fill(data.billingAddress);
await this.creditCardNo.fill(data.creditCardNo);
await this.creditCardType.selectOption({label: data.creditCardType});
await this.selectMonth.selectOption({label: data.expiryMonth});
await this.selectYear.selectOption({label: data.expiryYear});
await this.ccvNumber.fill(data.cvvNumber)
}
async clickBookNow(){
    await this.bookNow.click();
}

async BookNow(){
    await this.fillForm(data);
    await this.bookNow.click();
}

async expectFirstNameError(text) {
    await expect(this.firstNameError).toBeVisible();
    await expect(this.firstNameError).toHaveText(text)
}

async expectLastNameError(text) {
    await expect(this.lastNameError).toBeVisible();
    await expect(this.lastNameError).toHaveText(text)

}

async expectBAError(text){
    await expect(this.billingAddressError).toBeVisible();
     await expect(this.billingAddressError).toHaveText(text);
}

async expectCreditCardNoError(text){
    await expect(this.creditCardError).toBeVisible();
       await expect(this.creditCardError).toHaveText(text);
}
async expectCreditCardTypeError(text){
    await expect(this.creditCardTypeError).toBeVisible();
await expect(this.creditCardTypeError).toHaveText(text);
}

async expectExpiryMonthError(text){
    await expect(this.expiryMonthError).toBeVisible();
     await expect(this.expiryMonthError).toHaveText(text);
}
async expectExpiryYearError(text){
    await expect(this.expiryYearError).toBeVisible();
    await expect(this.expiryYearError).toHaveText(text);
}
async expectCvvNoError(text){
    await expect(this.cvvNumberError).toBeVisible();
 await expect(this.cvvNumberError).toHaveText(text);
}
async clickCancel(){
    await this.cancel.click();
}

}
module.exports = {BookingPage};