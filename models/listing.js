const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./reviews.js"); // Ensure correct filename

const listingSchema = new Schema({
  title: { type: String, required: true },
  description: String,
  image: {
    url: { type: String, default: "default.jpg" },
    filename: String
  },
  price: { type: Number, required: true, min: 0 },
  location: String,
  country: String,
  reviews: [
    { type: Schema.Types.ObjectId, ref: "Review" }
  ],
  owner: { type: Schema.Types.ObjectId, ref: "User" },
  geometry:{
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  }
});

// Delete reviews when listing is deleted
listingSchema.post(["findOneAndDelete", "findByIdAndDelete"], async function (listing) {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

module.exports = mongoose.model("Listing", listingSchema);
