const User = require("../models/user");

// render sign up
module.exports.renderSignUp = async (req, res) => {
  res.render("user/signUp.ejs");
};

// Sign up
module.exports.signUp = async (req, res, next) => {
  try {
    let { username, email, password } = req.body;
    const newUser = new User({ username, email });
    const userRegister = await User.register(newUser, password);
    console.log(userRegister);
    req.login(userRegister, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", "Welcome to Wanderlust");
      res.redirect("/listings");
    });
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/signup");
  }
};

// Render login
module.exports.renderLogin = (req, res) => {
  res.render("user/login.ejs");
};

// login
module.exports.login = async (req, res) => {
  req.flash("success", "Welcome back to Wanderlust");
  let redirectUrl = res.locals.redirectUrl || "/listings";
  res.redirect(redirectUrl);
};

// logout
module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "You log-out successfully");
    res.redirect("/listings");
  });
};
