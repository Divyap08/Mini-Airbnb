const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
          type: String,
    },
    image: {
          type: String,
          default: "https://unsplash.com/photos/adults-celebrating-with-disco-ball-TUvRK41hUCM",
          set: (v) => v === "" 
          ? "https://unsplash.com/photos/adults-celebrating-with-disco-ball-TUvRK41hUCM" 
          : v,
    },
    price: {
        type: Number,
    },
    location: {
          type: String,
    },
    country: {
          type: String,
    },
});

const Listing = mongoose.model("Listing",listingSchema);

module.exports = Listing;