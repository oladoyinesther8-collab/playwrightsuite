const {test, expect} = require('@playwright/test');

class SearchPage {
    constructor(page) {
        this.page = page;
        this.locationDropdown = page.locator('#location');
        this.hotelsDropdown = page.locator('#hotels');
        this.roomTypeDropdown = page.locator('#room_type');
        this.numberOfRoomsDropdown = page.locator('#room_nos');
        this.checkInDateInput = page.locator('#datepick_in'); 
        this.checkOutDateInput = page.locator('#datepick_out');
        this.adultsPerRoomDropdown = page.locator('#adult_room');
        this.childrenPerRoomDropdown = page.locator('#child_room');
        this.searchButton = page.locator('#Submit');
        this.resetButton = page.locator('#Reset');



        // Field validation error messages locators
        this.locationError = page.locator('#location_span');
        this.numberOfRoomsError = page.locator('#num_room_span');
        this.checkInDateError = page.locator('#checkin_span');
        this.checkOutDateError = page.locator('#checkout_span');
        this.adultsPerRoomError = page.locator('#adult_room_span');
        // 
    }
    async goto() {
        await this.page.goto('https://adactinhotelapp.com/SearchHotel.php');
    }
    
  async selectLocation(location) {
    await this.locationDropdown.selectOption({ label: location});
  }
  async selectHotel(hotel) {
    await this.hotelsDropdown.selectOption({ label: hotel });
  }
  async selectRoomType(roomType) {
    await this.roomTypeDropdown.selectOption({label: roomType });
  }
  async selectNumberOfRooms(numberOfRooms) {
    await this.numberOfRoomsDropdown.selectOption({ label: numberOfRooms });
  }
  async fillCheckInDate(checkInDate) {
    await this.checkInDateInput.fill(checkInDate);
  }
  async fillCheckOutDate(checkOutDate) {
    await this.checkOutDateInput.fill(checkOutDate);
  }
  async selectAdultsPerRoom(adultsPerRoom) {
    await this.adultsPerRoomDropdown.selectOption({ label: adultsPerRoom });
  }     
  async selectChildrenPerRoom(childrenPerRoom) {
    await this.childrenPerRoomDropdown.selectOption({label: childrenPerRoom });
  }
  async clickSearch() {
    await this.searchButton.click();
  }

  async clickReset() {
    await this.resetButton.click()
  }

  async fillForm(data) {
    await this.selectLocation(data.location);
    await this.selectHotel(data.hotel);
    await this.selectRoomType(data.roomType);
    await this.selectNumberOfRooms(data.numberOfRooms);
    await this.fillCheckInDate(data.checkInDate);
    await this.fillCheckOutDate(data.checkOutDate);
    await this.selectAdultsPerRoom(data.adultsPerRoom);
    await this.selectChildrenPerRoom(data.childrenPerRoom);
  }

    async search(data) {
    await this.fillForm(data);
    await this.clickSearch();
  }
async expectLocationError(text){
  await expect(this.locationError).toBeVisible();
  await expect(this.locationError).toHaveText(text);
}

async expectNoOfRooms(text){
await expect(this.numberOfRoomsError).toBeVisible();
await expect(this.numberOfRoomsError).toHaveText(text);
}

async expectCheckinError(text){
await expect (this.checkInDateError).toBeVisible();
await expect (this.checkInDateError).toHaveText(text);
}

async expectCheckOutError(text){
  await expect(this.checkOutDateError).toBeVisible();
  await expect(this.checkOutDateError).toHaveText(text);
}
async expectAdultPerRoom(text){
await expect(this.adultsPerRoomError).toBeVisible();
await expect(this.adultsPerRoomError).toHaveText(text);
}

}
 module.exports = { SearchPage };