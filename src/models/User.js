const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: {
        type: String,
    },
    password: {
        type: String,
    },
    firstName: {
        type: String,
    },
    lastName: {
        type: String,
    },
    address: {
        type: String,
    },
    phoneNumber: {
        type: String,
    },
    gender: {
        type: Boolean,
    },
    roleId: {
        type: String,
    },
    positionId: {
        type: String,
    },
});

const User = mongoose.model('User', userSchema);

module.exports = User;