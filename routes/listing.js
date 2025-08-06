const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer')
const {storage}=require("../cloudConfig.js")
const upload = multer({ storage })
// "/" → Show all listings and create a new listing
router.route("/")
  .get(wrapAsync(listingController.index))   
  .post(isLoggedIn,upload.single("listing[image]"),wrapAsync(listingController.createListing));


// "/new" → Render form to create a new listing
router.get("/new", isLoggedIn, listingController.renderNewForm);

// "/:id" → Show, update, and delete a single listing
router.route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(isLoggedIn,isOwner,validateListing,upload.single("listing[image]"),wrapAsync(listingController.updateListing))
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

// "/:id/edit" → Render edit form for a listing
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));

module.exports = router;
