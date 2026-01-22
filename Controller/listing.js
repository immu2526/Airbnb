const Listing = require("../model/list.js");

module.exports.index = async (req, res) => {
  const mongoDBlistings = await Listing.find();
  res.render("./listings/index.ejs", { mongoDBlistings });
};

module.exports.newListing = (req, res) => {
  res.render("./listings/new.ejs");
};

module.exports.addListing = async (req, res, next) => {
  let url = req.file.path;
  let filename = req.file.filename;
  console.log(url, "...", filename);
  let newdata = new Listing(req.body.listing);
  newdata.owner = req.user._id;
  newdata.image = { url, filename };
  await newdata.save();
  req.flash("msg", "Add successfully !");
  res.redirect("/listings");
};

module.exports.editListing = async (req, res) => {
  let { id } = req.params;
  let mongoDB = await Listing.findById(id);
  let original = mongoDB.image.url;
  original = original.replace("/upload", "/upload/w_250");
  res.render("./listings/edit.ejs", { mongoDB, original });
};

module.exports.editlistin2 = async (req, res) => {
  let { id } = req.params;
  let mongoDB = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

  if (typeof req.file != "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    mongoDB.image = { url, filename };
    await mongoDB.save();
  }

  req.flash("msg", "Edit successfully !");
  res.redirect(`/listings/${id}`);
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  let mongoDB = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
  if (!mongoDB) {
    req.flash("error", "Request list was deleted");
    res.redirect("/listings");
  }
  res.render("./listings/show.ejs", { mongoDB });
};

module.exports.destroy = async (req, res) => {
  let { id } = req.params;
  let mongoDB = await Listing.findByIdAndDelete(id);
  // console.log(mongoDB)
  req.flash("msg", "Delete successfully !");
  res.redirect("/listings");
};
