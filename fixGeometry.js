require("dotenv").config();
const mongoose = require("mongoose");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const Listing = require("./models/listings.js");

const geocoder = mbxGeocoding({ accessToken: process.env.MAP_TOKEN });
const dbUrl = "mongodb://127.0.0.1:27017/Wanderlust";

async function main() {
  await mongoose.connect(dbUrl);
  const listings = await Listing.find({ "geometry.coordinates.0": { $exists: false } });
  console.log("Listings to fix:", listings.length);

  for (const listing of listings) {
    const query = [listing.location, listing.country].filter(Boolean).join(", ");
    if (!query) continue;
    const response = await geocoder.forwardGeocode({ query, limit: 1 }).send();
    const feature = response.body.features[0];
    if (!feature) continue;
    await Listing.updateOne({ _id: listing._id }, { $set: { geometry: feature.geometry } });
    console.log("Updated:", listing.title);
  }
}

main().catch(console.error).finally(() => mongoose.disconnect());
