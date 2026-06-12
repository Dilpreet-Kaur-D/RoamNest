const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/expressError.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controller/listings.js");
const {storage}=require("../cloudConfig.js");
const multer  = require('multer');
//multer is used to parse multipart/form data
const upload = multer({ storage });
// Whenever a file is uploaded, multer store it inside the uploads folder(it is temporary thing).but we know at then ends files are going to upload on third party server..now we have changed folder name to cloud storage

//here we are using Router.route to combine the routes  have same path verb like get and post request on "/"..no need to define path again and again like below function is combination of Index Route and Create Route
// router.get("/", wrapAsync(listingController.index));
// router.post("/",isLoggedIn, validateListing, wrapAsync(listingController.createdListing));

router.route("/")
    .get(wrapAsync(listingController.index))
    .post(isLoggedIn, upload.single('listing[image]'),validateListing, wrapAsync(listingController.createdListing));
    
// upload.single('avatar') is a Multer middleware that tells Multer:Accept exactly one file from the form field named avatar.and data sent to req.file
//New Route---------------------------------------------------
router.get("/new", isLoggedIn, listingController.renderNewForm);


//Show and Update and Delete Route
router.route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(isLoggedIn, isOwner,upload.single('listing[image]'),validateListing, wrapAsync(listingController.updateListing))
    .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));


//Edit Route-------------------------------------------------
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));


module.exports = router;
