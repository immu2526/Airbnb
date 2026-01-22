const express = require("express");
const Listing = require("../model/list.js");
const wrapAsync = require("../ErrorHandle/wrapAsync.js");
const router = express.Router();
const { isLoging, isOwner } = require("../middleware.js");
const controller = require("../Controller/listing.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });
const { listingValidations } = require("../middleware.js");

// Show all listings

router
  .route("/")
  .get(wrapAsync(controller.index))
  .post(
    listingValidations,
    upload.single("listing[image]"),
    wrapAsync(controller.addListing)
  );

// Add new Data

router.get("/new", isLoging, controller.newListing);

// edit Data

router.get("/:id/edit", isLoging, wrapAsync(controller.editListing));

router
  .route("/:id")
  .put(
    upload.single("listing[image]"),
    isOwner,
    wrapAsync(controller.editlistin2)
  )
  .get(wrapAsync(controller.showListing))
  .delete(isOwner, wrapAsync(controller.destroy));

module.exports = router;
