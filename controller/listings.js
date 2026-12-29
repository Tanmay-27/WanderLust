require("dotenv").config();
const mongoose = require("mongoose");
const Listing = require("../models/listings");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

//INDEX    the search code goes here


module.exports.index = async (req, res) => {
  const { category, q = "" } = req.query;
  const regex = new RegExp(String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");

  const allisting = await Listing.find({
    ...(category && { category }),
    ...(q && { $or: ["title", "location", "country", "category"].map((field) => ({ [field]: regex })) }),
  });

  res.render("listings/index.ejs", { allisting, category });
};

// RENDERNEWFORM
module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

// NEWPOST
module.exports.newPost = async (req, res) => {
  let response = await geocodingClient
    .forwardGeocode({
      query: req.body.listing.location,
      limit: 1,
    })
    .send();


  let url = req.file.path;
  let filename = req.file.filename;

  console.log(url, "..", filename);
  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;

  newListing.image = { url, filename };

  newListing.geometry = response.body.features[0].geometry;
  let saveListing = await newListing.save();
  console.log(saveListing);
  
  req.flash("success", "New Listings was Created");
  res.redirect("/listings");
};

//SHOW ROUTE
module.exports.showRoute = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
  if (!listing) {
    req.flash("error", "You requested route does not exist");
    return res.redirect("/listings");
  }
  console.log(listing);
  res.render("listings/show.ejs", { listing });
};

//EDIT ROUTE
module.exports.editRoute = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "You requested route does not exist");
    return res.redirect("/listings");
  }
  res.render("listings/edit.ejs", { listing });
};

//UPDATE ROUTE
module.exports.updateRoute = async (req, res) => {
  let { id } = req.params;
  const newListing = await Listing.findByIdAndUpdate(id, {
    ...req.body.listing,
  });

  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    newListing.image = { url, filename };
    await newListing.save();
  }
  req.flash("success", " Listings was updated");
  res.redirect(`/listings/${id}`);
};

// DELETE ROUTE
module.exports.destroyRoute = async (req, res) => {
  let { id } = req.params;
  let deleteListing = await Listing.findByIdAndDelete(id);
  console.log(deleteListing);
  req.flash("success", "Listings was Deleted");
  res.redirect("/listings");
};
