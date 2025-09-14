// const user = require('../models/user')

const validPassword = (name, password) => {
    //   this.validStringData(name, password)
    const strongPwdRegex = /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
    if (!strongPwdRegex.test(password)) {
        throw `${name} is invalid. Your password must be atleast 8 characters long, with one upper case,lower case character, one number and a special character.`;

    }
}


const validEmail = (name, email) => {
    // validStringData(name,email)
    const emailRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    const valid = emailRegex.test(String(email).toLowerCase());
    if (!valid) {
        throw `${name} is invalid. please enter a valid ${name}`;
    }
};

const validPhNumber = (name, number) => {
//    const numTenRegex = /^[1]\d{10}$/;
    const numElevenRegex = /^[123456789]\d{9}$/;
    let valid =  numElevenRegex.test(number);
    if (!valid) {
        throw `${name} is invalid. Please enter a valid ${name}`;

    }
}

const validators = { 
    validPassword,
    validEmail,
    validPhNumber };
module.exports = validators