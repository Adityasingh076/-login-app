const mongoose = require('mongoose');

const registerSchema= new mongoose.Schema({
    Username:{
        type: String ,
        required: true,
    },
    email:{
        type :String,
        required: true,
        unique: true,
    },
    password:{
        type: String,
        required: true,
    }
})

const usermodel = mongoose.model('User', registerSchema);

module.exports = usermodel;