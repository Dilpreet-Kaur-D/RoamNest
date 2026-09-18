require("dotenv").config();

const mongoose = require("mongoose");
const Listing = require("./models/listing.js");

const dbUrl = process.env.ATLASDB_URL;

const categoryMap = {
    "Cozy Beachfront Cottage": "Beach",
    "Modern Loft in Downtown": "Iconic Cities",
    "Mountain Retreat": "Mountains",
    "Historic Villa in Tuscany": "Homes",
    "Secluded Treehouse Getaway": "Camping",
    "Beachfront Paradise": "Beach",
    "Rustic Cabin by the Lake": "Homes",
    "Luxury Penthouse with City Views": "Iconic Cities",
    "Ski-In/Ski-Out Chalet": "Mountains",
    "Safari Lodge in the Serengeti": "Camping",
    "Historic Canal House": "Iconic Cities",
    "Private Island Retreat": "Beach",
    "Charming Cottage in the Cotswolds": "Homes",
    "Historic Brownstone in Boston": "Iconic Cities",
    "Beachfront Bungalow in Bali": "Beach",
    "Mountain View Cabin in Banff": "Mountains",
    "Art Deco Apartment in Miami": "Iconic Cities",
    "Tropical Villa in Phuket": "Amazing Pools",
    "Historic Castle in Scotland": "Castles",
    "Desert Oasis in Dubai": "Desert",
    "Rustic Log Cabin in Montana": "Mountains",
    "Beachfront Villa in Greece": "Beach",
    "Eco-Friendly Treehouse Retreat": "Camping",
    "Historic Cottage in Charleston": "Homes",
    "Modern Apartment in Tokyo": "Iconic Cities",
    "Lakefront Cabin in New Hampshire": "Mountains",
    "Luxury Villa in the Maldives": "Beach",
    "Ski Chalet in Aspen": "Mountains",
    "Secluded Beach House in Costa Rica": "Beach"
};

async function updateCategories() {

    try {

        await mongoose.connect(dbUrl);

        console.log("Connected to MongoDB");

        let updatedCount = 0;

        for (const [title, category] of Object.entries(categoryMap)) {

            const result = await Listing.updateOne(
                { title: title },
                { $set: { category: category } }
            );

            if (result.modifiedCount > 0) {
                updatedCount++;
                console.log(`Updated: ${title} → ${category}`);
            } else {
                console.log(`Not updated: ${title}`);
            }
        }

        console.log(`\nTotal listings updated: ${updatedCount}`);

    } catch (err) {

        console.log("Error updating categories:", err);

    } finally {

        await mongoose.connection.close();
        console.log("Database connection closed");

    }
}

updateCategories();