const Listing = require("../model/list.js");
const Review = require("../model/review.js");

module.exports.destroy = async (req, res, next) => {
  let { id } = req.params;
  let { reviewId } = req.params;
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });

  await Review.findByIdAndDelete(reviewId);
  req.flash("msg", "Delete review successfully !");
  res.redirect(`/listings/${id}`);
};

//
module.exports.showReview = async (req, res) => {
  console.log(req.params);
  let { id } = req.params;
  let mongoDB = await Listing.findById(id);
  let mongoReviewData = new Review(req.body.Review);
  mongoReviewData.author = req.user._id;
  mongoDB.reviews.push(mongoReviewData);
  await mongoReviewData.save();
  await mongoDB.save();
  console.log(mongoDB);
  req.flash("msg", "Add review successfully !");
  res.redirect(`/listings/${id}`);
};
