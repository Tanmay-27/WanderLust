const express = require("express");
const router = express.Router();
const User = require("../models/user");
const passport = require("passport");
const { saveRedirect } = require("../middleware.js");

const userController = require("../controller/user.js");

// Render sign up form
//Sign up
router.route("/signup")
.get(userController.renderSignUp)
.post(userController.signUp)

// router.get("/signup", userController.renderSignUp);
//Sign up
// router.post("/signup", userController.signUp);

//Render login
//Login
router.route("/login")
.get( userController.renderLogin)
.post(
  saveRedirect,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: "You Entered a wrong username or password",
  }),
  userController.login,
);

//Render login
// router.get("/login", userController.renderLogin);

//Login
// router.post(
//   "/login",
//   saveRedirect,
//   passport.authenticate("local", {
//     failureReact: "/login",
//     failureFlash: true,
//   }),
//   userController.login,
// );

//Logout
router.get("/logout", userController.logout);

module.exports = router;
