const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

//before connecting to mongoose always test mongodb in terminal and test mongoshell atleat once
main().then(() => { console.log("connected to DB"); }).catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');

}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data=initData.data.map((obj)=>({...obj,owner:"6a1d7b0cc751b95c27bca930"}));
    // the parentheses around the object..=>().. tell JavaScript.This is an object expression that should be returned automatically.
    await Listing.insertMany(initData.data);
    // here initData is object and data is key
    console.log("data was initialized");
}

initDB();