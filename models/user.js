const { required } = require("joi");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose=require("passport-local-mongoose").default;//is a Mongoose plugin that simplifies building username and password login with Passport....we write .default() to import it as function not object

//1. creating Schema
const userSchema=new Schema({
    email:{
        type:String,
        required:true
    },

});
//by default-Passport-Local Mongoose will add a username, hash and salt field to store the username, the hashed password and the salt value.

// console.log(typeof passportLocalMongoose);
userSchema.plugin(passportLocalMongoose);
//Additionally, Passport-Local Mongoose adds some methods to your Schema.

//2. creating model
module.exports = mongoose.model('User', userSchema);

