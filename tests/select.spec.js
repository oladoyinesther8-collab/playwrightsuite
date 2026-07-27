const { test, expect } = require('@playwright/test') ;
const { LoginPage } = require ('../pages/login');
const { SearchPage } = require ('../pages/search');
const {createDate} = require('../utils/data');
const { SelectPage } = require ('../pages/select');

test.describe('Search Hotel test', ()=>{
let Data;
let selectPage;

test.beforeEach( async ({page}) =>{
    const loginPage = new LoginPage(page);
     await loginPage.goto();
     await loginPage.login(process.env.LOGIN_USERNAME, process.env.LOGIN_PASSWORD);
const searchPage = new SearchPage (page);
await expect (page).toHaveURL('https://adactinhotelapp.com/SearchHotel.php');
 Data = {
    location: 'Sydney',
    hotel: 'Hotel Sunshine',
    roomType: 'Standard',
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
selectPage = new SelectPage(page);
await expect (page).toHaveURL('https://adactinhotelapp.com/SelectHotel.php');
})

test.skip('user should be able to select the hotel', async ({page}) =>{
await selectPage.checkRadioButton()
await expect (selectPage.radioButton).toBeChecked();
})

test ('the table data matches the required data', async ({page})=>{
    await expect (page.locator('#hotel_name_0')).toBeVisible();
    await expect (page.locator('#hotel_name_0')).toHaveValue('Hotel Sunshine')
})




});





