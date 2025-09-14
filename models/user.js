const mongoose = require('mongoose')
const bcrypt = require('bcrypt');
const { lowerCase } = require('lodash');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    dob: {
        type: Date,
        required: true
    },
    gender: {
        type: String,
        enum: ['male', 'femail'],
        required: true
    },
    mobile: {
        type: Number,
        unique: true,
        default: ''
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        unique: true
    },
    password: {
        type: String,
        require: true
    },
    avatar: {
        type: String, //store base64 encoded
        default: ''
    }
});

userSchema.pre('save', async function (next) {
    const user = this;
    if (!user.isModified('password')) return next();
    try {
        // hash password generation
        const salt = await bcrypt.genSalt(10);
        // hash password 
        const hashedPassword = await bcrypt.hash(user.password, salt);
        user.password = hashedPassword;
        next()
    } catch (err) {
        return next(err)
    }
})

userSchema.methods.comparePassword = async function (candidatePassword) {
    try {
        const isMatch = await bcrypt.compare(candidatePassword, this.password)
        return isMatch;
    } catch (err) {
        throw err
    }
}

const user = mongoose.model('user', userSchema)
module.exports = user