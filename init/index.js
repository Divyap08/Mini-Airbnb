const mongoose = require("mongoose");
const initData = require("./data.js");  //require sample data
const Listing = require("../models/listing.js");  //require listing model

const MONGO_URL = "mongodb://127.0.0.1:27017/airbnb";
main()
.then(() => {
    console.log("connencted to DB");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async() => {
    //delete data from db if already available
    await Listing.deleteMany({});

    //then insert sample data
    await Listing.insertMany(initData.data);

    console.log("data init");
}

initDB();  //call