const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        filename: {
            type: String,
            default: "listingimage",
        },
        url: {
            // type is string due to url
            type: String,
            // default is for when no image is given initially means image is undefined
            default: "https://plus.unsplash.com/premium_photo-1687996106476-9e851e2b0eba?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            // set is when image is empty or intentionally not given 
            set: v => v?.trim() === "" ? undefined : v,
            // This is an arrow function that uses optional chaining (?.)[means If v is not null or undefined, call trim().Otherwise, return undefined without throwing an error.]and a ternary operator (? :).
        }
    },
    price: {
        type: Number,
        min: [0, "Price cannot be negative"]
        // min: [minimumValue, errorMessage]
    },
    location: String,
    country: String,
    country: String,

    category: {
        type: String,
        // enum means your category can only be one of the categories we have decided.
        enum: [
            "Trending",
            "Iconic Cities",
            "Homes",
            "Mountains",
            "Castles",
            "Farms",
            "Beach",
            "Amazing Pools",
            "Camping",
            "Arctic",
            "Desert"
        ],
          required: true
    },

    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        },
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    geometry: {
        type: {
            type: String, // Don't do `{ geometry: { type: String } }`
            enum: ['Point'], // 'geometry.type' must be 'Point'
            required: true
        },
        coordinates: {
            type: [Number],//array of numbers
            required: true
        }
    }
});

//middleware for When a listing is deleted, automatically delete all reviews that belong to that listing.
listingSchema.post("findOneAndDelete", async (listing) => {

    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    }

});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;