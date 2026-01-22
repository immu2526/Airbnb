if (process.env.NODE_ENV != "production") {
  require("dotenv").config();
}
// console.log(process.env);

const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const ExpressError = require("./ErrorHandle/customError.js");
const path = require("path");
const ejsMate = require("ejs-mate");
const Routelisting = require("./Routes/listing.js");
const RouteReview = require("./Routes/review.js");
const RouteUser = require("./Routes/user.js");
//
const flash = require("connect-flash");
const MongoStore = require("connect-mongo");
const session = require("express-session");
const User = require("./model/user.js");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const { error } = require("console");
//
let app = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

//
let MONGOURL = process.env.ATLASDB_URL;

async function main() {
  await mongoose.connect(MONGOURL);
}

main()
  .then((res) => console.log("Mongo Connected"))
  .catch((err) => console.log(err));

//

const conncestSession = {
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};

// flash middleware

app.use(session(conncestSession));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

//
app.use((req, res, next) => {
  res.locals.message = req.flash("msg");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});

app.use("/listings", Routelisting);
app.use("/listings/:id/reviews", RouteReview);
app.use("/", RouteUser);

// home page

app.get("/", (req, res) => {
  res.send("ok ");
});

// Error page

app.use((req, res, next) => {
  next(new ExpressError(404, "page not founded"));
});

app.use((err, req, res, next) => {
  let { statuscode = 500, message } = err;
  res.status(statuscode).send(message);
});

// server

app.listen(8000, () => {
  console.log("server is runnig in port 8000");
});
