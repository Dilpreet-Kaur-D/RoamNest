const mongoose = require("mongoose");
const Schema = mongoose.Schema;

//1. creating Schema
const reviewSchema = new Schema({
    comment: {
        type: String
    },
    rating: {
        type: Number,
        min: 1,
        max: 5
    },
    createdAt:{
        type:Date,
        defualt:Date.now()//if no value is given then present date through milliseconds
    },
    author:{
        type:Schema.Types.ObjectId,
        ref:"User"
    }
});

//2. creating model
module.exports=mongoose.model("Review",reviewSchema);

//now we want that each review document is for particular Listing...so here is one to many(second case relationship)between Listing and Review..so we now we associate child in parent schema