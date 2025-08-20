const bcrypt = require('bcryptjs');
const User = require("../models/User.js");

const salt = bcrypt.genSaltSync(10);

//ham tao user moi va bam mat khau
let createNewUser = async (data) => {
    return new Promise(async (resolve, reject) => {
        try {
            let hashPasswordFromBcrypt = await hashUserPassword(data.password)
            await User.create({
                email: data.email,
                password: hashPasswordFromBcrypt,
                firstName: data.firstName,
                lastName: data.lastName,
                address: data.address,
                phoneNumber: data.phoneNumber,
                gender: data.gender === '1' ? true : false,
                roleId: data.roleId,
            })

            resolve('ok create a new user succeed!');

        } catch (e) {
            reject(e)
        }

    })
}

//lay tat ca findAll CRUD
let getAllUser = async () => {
    return new Promise(async (resolve, reject) => { 
        try {
            let users = await User.find({});

            resolve(users);

        } catch (e) {
            reject(e)
        }
    })
}

//lay findone CRUD
let getUserInfoById = async (userId) => {
    return new Promise(async (resolve, reject) => { 
        try {
            let user = await User.findById(userId);

            if (user) {
                resolve(user);
            } else {
                resolve([]); 
            }

        } catch (e) {
            reject(e)
        }
    })
}


let updateUser = async (data) => {
    return new Promise(async (resolve, reject) => {
        try {
            let user = await User.findById(data.id);
            if (user) {
                user.firstName = data.firstName;
                user.lastName = data.lastName;
                user.address = data.address;
                await user.save();

                let allUsers = await User.find({});
                resolve(allUsers);
            } else {
                resolve([]); 
            }
        } catch (e) {
            reject(e)
        }
    })
}


//ham xoa user
let deleteUserById = async (userId) => {
    return new Promise(async (resolve, reject) => {
        try {
            await User.findByIdAndDelete(userId);

            resolve(); 

        } catch (e) {
            reject(e);
        }
    })
}

//bam mat khau
let hashUserPassword = (password) => {
    return new Promise(async (resolve, reject) => { 
        try {
            let hashPassword = await bcrypt.hashSync(password, salt);
            resolve(hashPassword);
        } catch (e) {
            reject(e)
        }
    })
}

module.exports = {
    createNewUser: createNewUser,
    getAllUser: getAllUser,
    getUserInfoById: getUserInfoById,
    updateUser: updateUser,
    deleteUserById: deleteUserById
}