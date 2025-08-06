
const express = require("express");
const router = express.Router({ mergeParams: true }); // allows access to :id from parent route
const wrapAsync = require("../utils/wrapAsync.js");
const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");

// Create a new review
router.route("/")
  .post(isLoggedIn, validateReview, wrapAsync(reviewController.createReview));

// Delete an existing review
router.route("/:reviewId")
  .delete(isLoggedIn, isReviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;
