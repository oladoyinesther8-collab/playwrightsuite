const {test, expect} = require('@playwright/test');
class SelectPage{
constructor(page){
this.page = page
this.radioButton = page.getByRole('radio');
this.continueButton = page.getByRole('button', {name: 'Continue'});
this.cancelButton = page.getByRole('button', {name: 'Cancel'});
}

async goto(){
    await this.page.goto('https://adactinhotelapp.com/SelectHotel.php');
}

async checkRadioButton(){
await this.radioButton.check()
}

async clickContinueButton(){
await this.continueButton.click();
}
async clickCancelButton(){
await this.cancelButton.click()
}

}
module.exports = { SelectPage }