const express = require("express");
const wrapAsync = require("../ErrorHandle/wrapAsync");
const router = express.Router();
const passport = require("passport");
const { saveRedirectURL } = require("../middleware.js");
const signupController = require("../Controller/user.js");

router
  .route("/signup")
  .get(signupController.signuppage)
  .post(wrapAsync(signupController.signup));

// router.get("/signup", signupController.signuppage);

// router.post("/signup", wrapAsync(signupController.signup));

router
  .route("/login")
  .get(signupController.loging)
  .post(
    saveRedirectURL,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    signupController.ligingPost
  );
// router.get("/login", signupController.loging);

// router.post(
//   "/login",
//   saveRedirectURL,
//   passport.authenticate("local", {
//     failureRedirect: "/login",
//     failureFlash: true,
//   }),
//   signupController.ligingPost
// );

router.get("/logout", signupController.logOut);

module.exports = router;
