const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listings.js");
const { isLoggedIn, isOwner } = require("../middleware.js");
const { validateListing } = require("../middleware.js");
const listingController = require("../controller/listings.js");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js")
const upload = multer({ storage})


//INDEX ROUTE
//NEW POST


router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    upload.single('listing[image]'),
    validateListing, 
    wrapAsync(listingController.newPost));

// router.get(
//   "/",
//   wrapAsync(listingController.index));

//NEW ROUTE
router.get("/new", isLoggedIn, listingController.renderNewForm);

//NEW POST
// router.post(
//   "/",
//   validateListing,
//   wrapAsync(listingController.newPost),
// );

//SHOW ROUTE
//UPDATE ROUTE
//DELETE ROUTE
router
  .route("/:id")
  .get(wrapAsync(listingController.showRoute))
  .put(
    isLoggedIn,
    isOwner,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.updateRoute),
  )
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyRoute));

//SHOW ROUTE
// router.get("/:id", wrapAsync(listingController.showRoute));

// EDIT ROUTE
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.editRoute),
);

//UPDATE ROUTE
// router.put(
//   "/:id",
//   isLoggedIn,
//   isOwner,
//   validateListing,
//   wrapAsync(listingController.updateRoute),
// );

//DELETE ROUTE
// router.delete(
//   "/:id",
//   isLoggedIn,
//   isOwner,
//   wrapAsync(listingController.destroyRoute),
// );

module.exports = router;
