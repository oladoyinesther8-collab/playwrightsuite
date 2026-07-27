 const  {test, expect} = require('@playwright/test');
 const {LoginPage} = require ('../pages/login');
 const {SearchPage} = require('../pages/search');
 const {SelectPage} = require ('../pages/select');
 const {BookingPage} = require ('../pages/book');
 const {generateBookingData} = require('../utils/data');
 const {createDate} = require('../utils/data')


 test.describe( 'Booking page tests', ()=>{
    let searchPage;
let bookingPage;
let Data;
let bookingData;

 test.beforeEach(async ({page})=>{

const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.login(process.env.LOGIN_USERNAME, process.env.LOGIN_PASSWORD);
await expect (page).toHaveURL('https://adactinhotelapp.com/SearchHotel.php');

// Search page 
searchPage = new SearchPage (page);
Data = {
    location: 'Sydney',
    hotel: 'Hotel Sunshine',
    roomType: 'Standard',
    numberOfRooms: '1 - One',
    checkInDate: createDate(5),
    checkOutDate: createDate(10),
    adultsPerRoom: '1 - One',
    childrenPerRoom: '1 - One'
};
await searchPage.search(Data);
await expect (page).toHaveURL('https://adactinhotelapp.com/SelectHotel.php');

// Select Page 
const selectPage = new SelectPage(page);
await selectPage.checkRadioButton()
await expect (selectPage.radioButton).toBeChecked();
await selectPage.clickContinueButton();
await expect (page).toHaveURL('https://adactinhotelapp.com/BookHotel.php');
// BookingData
bookingPage = new BookingPage (page);
bookingData = generateBookingData();
 })

test('user should be able to book hotel with valid details', async ({page})=>{
 await bookingPage.fillForm(bookingData);
 await bookingPage.clickBookNow();
await expect(page).toHaveURL('https://adactinhotelapp.com/BookingConfirm.php', { timeout: 15000 });
});


test('user should not be able to book hotel when all fields are empty', async ({page})=>{
await bookingPage.clickBookNow();
await bookingPage.expectFirstNameError('Please Enter your First Name');
await bookingPage.expectLastNameError('Please Enter you Last Name');
await bookingPage.expectBAError(' Please Enter your Address');
await bookingPage.expectCreditCardNoError('Please Enter your 16 Digit Credit Card Number');
await bookingPage.expectCreditCardTypeError(' Please Select your Credit Card Type');
await bookingPage.expectExpiryMonthError(' Please Select your Credit Card Expiry Month');
await bookingPage.expectCvvNoError(' Please Enter your Credit Card CVV Number');
})

test('user should not be able to login when credit card number is not up to 16 characters', async ({page})=>{
await bookingPage.fillForm({...bookingData, creditCardNo: '122333'});
await bookingPage.clickBookNow();
await bookingPage.expectCreditCardNoError('Please Enter your 16 Digit Credit Card Number');
 });

test.fixme('user should not be able to login when CVV Number is not up o three numbers', async ({page})=>{
    await bookingPage.fillForm({...bookingData, cvvNumber:12});
    await bookingPage.clickBookNow();
    await bookingPage.expectCvvNoError(' Please Enter your Credit Card CVV Number');
})

test(' clicking cancel takes user back to the select hotel page', async ({page})=>{
await bookingPage.clickCancel();
await expect (page).toHaveURL('https://adactinhotelapp.com/SelectHotel.php');
})
})

