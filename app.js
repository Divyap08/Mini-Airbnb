const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");  //require listing model

const MONGO_URL = "mongodb://127.0.0.1:27017/airbnb";
main()
.then(() => {
    console.log("connencted to DB");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect(MONGO_URL);
}

//Basic API 
app.get("/", (req,res) => {
    res.send("Hi,I am Root!");
});

//testing API
app.get("/testListing", async (req,res) => {

    let sampleListing = new Listing({
        title: "My Villa",
        description: "By the beach",
        price: 1200,
        location: "Calln, Goa",
        country: "India",
    });
    await sampleListing.save();
    console.log("Sample saved");
    res.send("Done testing");
});




app.listen(8080, () => {
    console.log("server is listening on port 8080");
});