const Listing = require("./model/list.js");
const Review = require("./model/review.js");
const { ListingSchema } = require("./Schema.js");
const ExpressError = require("./ErrorHandle/customError.js");
const { reviewsSchema } = require("./Schema.js");

//
module.exports.isLoging = (req, res, next) => {
  //   console.log(req.originalUrl);
  if (!req.isAuthenticated()) {
    req.session.redirectURL = req.originalUrl;

    // console.log(req.session.redirectURL);
    req.flash("error", "you must be loging to create listing!");
    return res.redirect("/login");
  }
  next();
};

module.exports.saveRedirectURL = (req, res, next) => {
  if (req.session.redirectURL) {
    // console.log(req.session);
    res.locals.redirectURL = req.session.redirectURL;
  }
  next();
};

module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  if (!listing.owner._id.equals(res.locals.currUser._id)) {
    req.flash("error", "You don't have permission to edit");
    return res.redirect(`/listings/${id}`);
  }
  next();
};

// is review owner

module.exports.isreviewauthor = async (req, res, next) => {
  let { id } = req.params;
  let { reviewId } = req.params;
  let review = await Review.findById(reviewId);

  if (!review.author._id.equals(res.locals.currUser._id)) {
    req.flash("error", "You don't have permission to delete");
    return res.redirect(`/Listings/${id}`);
  }
  next();
};

// validation middleware
/* ..... For the new data ......  */

module.exports.listingValidations = (req, res, next) => {
  let { error } = ListingSchema.validate(req.body);
  console.log(error);
  if (error) {
    throw new ExpressError(400, "missing require fields");
  } else {
    next();
  }
};

// review validations

module.exports.reviewValidation = (req, res, next) => {
  let { error } = reviewsSchema.validate(req.body);
  console.log(error);

  if (error) {
    throw new ExpressError(400, "missing required field");
  } else {
    next();
  }
};
