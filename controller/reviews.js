const Listing = require("../models/listings");
const Review = require("../models/reviews");


//REVIEWS ROUTE 
module.exports.reviewRoute = async (req, res) => {
  let listing = await Listing.findById(req.params.id);
  let newReview = new Review(req.body.review);
  newReview.author = req.user._id;
  console.log(newReview);
  listing.reviews.push(newReview);

  await listing.save();
  await newReview.save();

  console.log("review was submited");
  req.flash("success", "Review was submitted");
  res.redirect(`/listings/${listing._id}`);
};

// DESTROY REVIEW 
module.exports.destroyReview = async (req, res) => {
  let { id, reviewId } = req.params;

  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);

  req.flash("success", "Review was Deleted");
  res.redirect(`/listings/${id}`);
};
