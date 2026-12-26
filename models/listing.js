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
    filename: {
        type: String,
        default: "listingimage"
       },
    url: {
        type: String,
        default: "https://plus.unsplash.com/premium_photo-1794692796431-a485a3a26db0?q=80&w=896&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        set: (v) => v === "" ? "https://plus.unsplash.com/premium_photo-1794692796431-a485a3a26db0?q=80&w=896&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" : v
        }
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