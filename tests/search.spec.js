const {test, expect}= require ('@playwright/test');
const {SearchPage } = require ('../pages/search');
const {createDate} = require('../utils/data');
const {LoginPage} = require ('../pages/login');

test.describe ('Search Page', ()=>{
    let searchPage;
    let Data;
test.beforeEach(async ({page})=>{
    const loginPage = new LoginPage (page);
    await loginPage.goto();
    await loginPage.login(process.env.LOGIN_USERNAME, process.env.LOGIN_PASSWORD);
    searchPage = new SearchPage(page);
await expect (page).toHaveURL('https://adactinhotelapp.com/SearchHotel.php');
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
});

test('user should be able to search hotel', async ({page})=>{
await searchPage.search(Data);
await expect (page).toHaveURL('https://adactinhotelapp.com/SelectHotel.php');
});

test('user should not be able to search when all required fields are empty', async ({page})=>{
await searchPage.search({...Data, location:'- Select Location -'});
await searchPage.expectLocationError(' Please Select a Location');
})

test('user should not be able to select when number of rooms is empty', async ({page})=>{
await searchPage.search({...Data, numberOfRooms:'- Select Number of Rooms -'});
await searchPage.expectNoOfRooms(' Please Select Total Number of Rooms');
});

test('user should not be able to select hotel when checkin date is empty', async ({page}) => {
await searchPage.search({...Data, checkInDate: ''});
await searchPage.expectCheckinError('Please Select Check-In Date');
})

test ('user should not be able to select hotel when checkout date is empty', async ({page}) => {
await searchPage.search({...Data, checkOutDate: ''});
await searchPage.expectCheckOutError('Please Select Check-Out Date');
});

test (' user should be abe to submit when hotel field is empty', async ({page})=>{
await searchPage.search({...Data, hotel: '- Select Hotel -'});
await expect(page).toHaveURL('https://adactinhotelapp.com/SelectHotel.php');
});

test (' user should be abe to submit when room type  field is empty', async ({page})=>{
await searchPage.search({...Data, roomType: '- Select Room Type -'});
await expect(page).toHaveURL('https://adactinhotelapp.com/SelectHotel.php');
});


test (' user should be abe to submit when Children per Room field is empty', async ({page})=>{
await searchPage.search({...Data, childrenPerRoom: '0 - None'});
await expect(page).toHaveURL('https://adactinhotelapp.com/SelectHotel.php');
});

test('user should not be able to submit when Checkout date is before check in date', async ({page})=>{
await searchPage.search({...Data, 
    checkInDate:createDate(5),
    checkOutDate:createDate(2)
})
await searchPage.expectCheckinError('Check-In Date shall be before than Check-Out Date');
await searchPage.expectCheckOutError('Check-Out Date shall be after than Check-In Date');
})

test(' Reset button should clear all fields', async ({page})=>{
await searchPage.fillForm(Data);
await searchPage.clickReset();
await expect (searchPage.locationDropdown).toContainText('- Select Location -');
})

test('confirm that the data searched for was what was received', async ({page})=>{
await searchPage.search({...Data, hotel: '- Select Hotel -'});
await expect (page).toHaveURL('https://adactinhotelapp.com/SelectHotel.php')
await expect (page.locator('#location_1')).toBeVisible();
await expect (page.locator('#location_1')).toHaveValue('Sydney');


})


});
