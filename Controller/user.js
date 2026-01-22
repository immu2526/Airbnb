const User = require("../model/user");

//
module.exports.signuppage = async (req, res) => {
  res.render("./user/user.ejs");
};

//
module.exports.signup = async (req, res, next) => {
  try {
    let { username, email, password } = req.body;
    console.log(username, email, password);
    let signup = new User({ email, username });

    let register = await User.register(signup, password);
    console.log(register);
    req.login(register, (err) => {
      if (err) {
        return next();
      }
      console.log(register);
      req.flash("msg", "Welcome to Airbnb website");
      res.redirect("/listings");
    });
  } catch (e) {
    req.flash("error", `${e.message}`);
    res.redirect("/signup");
  }
};

//

module.exports.loging = (req, res) => {
  res.render("user/login.ejs");
};

//

module.exports.ligingPost = (req, res) => {
  req.flash("msg", "welcome to Airbnd");
  let redirect = res.locals.redirectURL || "/listings";
  res.redirect(redirect);
};

//

module.exports.logOut = (req, res, next) => {
  req.logOut((err) => {
    if (err) {
      return next();
    }
    req.flash("msg", "logged you out");
    res.redirect("/listings");
  });
};
