const express = require("express");
const router = express.Router({ mergeParams: true });

const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/reviews.js");
const Listing = require("../models/listings.js");
const {
  isLoggedIn,
  validateReview,
  isReviewAuthor,
} = require("../middleware.js");


const reviewsController = require("../controller/reviews.js")
//REVIEW ROUTE
// PAST

router.post(
  "/",
  isLoggedIn,
  validateReview,
  wrapAsync(reviewsController.reviewRoute),
);

// REVIEW DELETE ROUTE
router.delete(
  "/:reviewId",
  isLoggedIn,
  isReviewAuthor,
  wrapAsync(reviewsController.destroyReview),
);

module.exports = router;
