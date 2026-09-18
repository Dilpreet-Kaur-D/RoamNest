
const Listing = require("../models/listing.js");
const ExpressError = require("../utils/expressError.js");


module.exports.index = async (req, res) => {
    const { q, category } = req.query;

    let filter = {};

    // Search filter
    if (q && q.trim()) {
        const searchTerm = q.trim();

        filter.$or = [
            { title: { $regex: searchTerm, $options: "i" } },
            { location: { $regex: searchTerm, $options: "i" } },
            { country: { $regex: searchTerm, $options: "i" } },
            { description: { $regex: searchTerm, $options: "i" } }
        ];
    }

    // Category filter
    if (category && category.trim()) {
        filter.category = category.trim();
    }

    const allListings = await Listing.find(filter);

    res.render("listings/index.ejs", {
        allListings,
        searchQuery: q || "",
        selectedCategory: category || ""
    });
};

module.exports.renderNewForm = (req, res) => {
  console.log("req.user for render new Form", req.user);
  res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id).populate({
    path: "reviews", populate: {
      path: "author",
    }
  }).populate("owner");
  if (!listing) {
    req.flash("error", "Listing you requested for does not exist");
    return res.redirect("/listings");
  }
  console.log("From Show Route : ", listing);
  res.render("listings/show.ejs", { listing });
};

module.exports.createdListing = async (req, res, next) => {
  // let {title,description,image,price,country,location}=//req.body;...if this took more time to write then u can make listing an object and take value of names of all fields of form as key value parir in listing object in new.ejs
  let url = req.file.path;
  let filename = req.file.filename;

  const newListing = new Listing(req.body.listing);
  // creating new row through ....new model(data);
  newListing.owner = req.user._id;
  //req.user._id is a passport method which store info in session of current user
  newListing.image = { url, filename };

  // for geocoding
  async function geocodeLocation() {
    const address = `${newListing.location},${newListing.country}`
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`,
      {
        headers: {
          "User-Agent": "wanderlust-app"
        }
      }
    );
    const data = await res.json();
    // console.log("data created using nominatim:",data)
    if (data.length > 0) {
      return {// string
        lat: data[0].lat,
        lon: data[0].lon
      }
    }
    return null;
  }
  const cord = await geocodeLocation();
  console.log(cord);
  newListing.geometry = {
    type: "Point",
    coordinates: [
        parseFloat(cord.lon),
        parseFloat(cord.lat)
    ]
};
  let saveListing = await newListing.save();
  console.log("savedlisting after creating new listing", saveListing);
  // here we are directly saving the new listing to database ..it can have incionsistent data also if someone sent data through api or hoppscotch so to handle this async error use try and cach 
  req.flash("success", "New Listing Created!");
  res.redirect("/listings");
};

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing you requested for does not exist");
    return res.redirect("/listings");
  }
  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload", "/upload/ar_1.0,c_fill,w_200/bo_5px_solid_lightblue")
  res.render("listings/edit.ejs", { listing, originalImageUrl });
}

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;

  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing }, { runValidators: true, returnDocument: 'after' });
  //runValidators: true-runs schema validations during update.
  //{ returnDocument: 'after' }-returns updated document instead of old one.
  //deconstructing req.body--spread extracts all its fields c

  // if (!req.file) {
  //   throw new ExpressError(400, "Image is required");
  // }

  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    // if we havenot uploaded new image then filename and url will empty so first check it
    await listing.save();
  }

  req.flash("success", "Listing Updated!");
  res.redirect(`/listings/${id}`);
};


module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;
  let deletedlisting = await Listing.findByIdAndDelete(id);
  console.log(deletedlisting);
  req.flash("success", "Listing Deleted!");
  res.redirect(`/listings`);
};