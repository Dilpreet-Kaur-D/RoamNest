const Listing=require("./models/listing");
const Review = require("./models/review.js");
const ExpressError = require("./utils/expressError.js");
const { listingSchema, reviewSchema } = require("./schema.js");//for joi

module.exports.isLoggedIn = (req, res, next) => {
  console.log("Logged in user: ",req.user);
  if (!req.isAuthenticated()) {
     if (req.params.id) {
      req.session.redirectUrl = `/listings/${req.params.id}`;
    } else {
      req.session.redirectUrl = req.originalUrl;
    }
    //path before login 
    // all pages have access to req.session so we can access redirectUrl
    req.flash("error", "You must be logged!");
    return res.redirect("/login");
  }
  next();
}
//when passport authenticate user or make user login then it reset the session histroy of user ..so we are storing imp info in below middleware in res.locals because passport dont have access to locals
module.exports.saveRedirectUrl=(req,res,next)=>{
  if(req.session.redirectUrl){
    res.locals.redirectUrl=req.session.redirectUrl;

  }
  next();
}

//to check that currUser is listing owner while updating listing
module.exports.isOwner=async (req,res,next)=>{
  let {id}=req.params;
   let listing=await Listing.findById(id);
  if (!listing.owner._id.equals(res.locals.currUser._id)) {
    req.flash("error","You are not the owner of this Listing.");
    return res.redirect(`/listings/${id}`);
  }
  next();
}

//middleware for validate schema through joi
module.exports.validateListing = (req, res, next) => {
  console.log("requestbody of form while validate through joi: ",req.body);
  let { error } = listingSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

//middleware to validate reviews
module.exports.validateReview = (req, res, next) => {
    console.log(req.params.id);
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

//middleware to check whether person who waqnna delete review is review author or not
module.exports.isReviewAuthor=async (req,res,next)=>{
  let {id,reviewId}=req.params;
   let review=await Review.findById(reviewId);
  if (!review.author.equals(res.locals.currUser._id)) {
    req.flash("error","You are not the author of this Review.");
    return res.redirect(`/listings/${id}`);
  }
  next();
}