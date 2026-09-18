const Listing = require("../models/listing.js");

module.exports.home = async (req, res) => {
    const featuredListings = await Listing.find({})
        .sort({ _id: -1 })
        .limit(8);

    res.render("listings/home.ejs", {
        featuredListings,
        isHomePage: true
    });
};