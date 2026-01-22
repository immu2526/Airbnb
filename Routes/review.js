const express = require("express");
const router = express.Router({ mergeParams: true });

const wrapAsync = require("../ErrorHandle/wrapAsync.js");
const { isLoging, isreviewauthor } = require("../middleware.js");

const reviewControler = require("../Controller/review.js");

const { reviewValidation } = require("../middleware.js");

//

// Delete Reviews

router.delete("/:reviewId", isLoging, isreviewauthor, reviewControler.destroy);

// listing
// reviews

router.post(
  "/",
  isLoging,
  reviewValidation,
  wrapAsync(reviewControler.showReview)
);

module.exports = router;
