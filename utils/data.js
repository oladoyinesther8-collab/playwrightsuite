const { faker } = require('@faker-js/faker');
const { setDefaultAutoSelectFamily } = require('node:net');

// create a helper function to generate random user data fro each test.

function generateUserData (overrides = {}) {
    const password = 'Olajire12@';
       const rawUsername = faker.internet.username();
       const username = rawUsername.replace(/[^a-zA-Z0-9]/g, '');
    const userData = {
        username,
        password,
        confirmPassword: password,
        fullname: faker.person.fullName(),
        email: faker.internet.email(),
        
    };
    return { ...userData, ...overrides };
};


function createDate(daysFromNow) {
const date = new Date();

date.setDate(date.getDate() + daysFromNow)
const day = String(date.getDate()).padStart(2, '0');
const month = String(date.getMonth() + 1).padStart(2, '0');
const year = (date.getFullYear());
return `${day}/${month}/${year}`;
}


function generateBookingData(overrides = {}) {
    const bookingData = {
firstName:faker.person.firstName(),
lastName:faker.person.lastName(),
billingAddress:faker.location.streetAddress(),
creditCardNo:faker.finance.creditCardNumber('#### #### #### ####').replace(/\D/g, ''),
creditCardType:'VISA',
expiryMonth:'September',
expiryYear:'2028',
cvvNumber:faker.finance.creditCardCVV()
    };
    return {...bookingData, ...overrides};
};

module.exports = { generateUserData, createDate, generateBookingData };
