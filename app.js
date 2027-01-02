const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");  //require listing model
const path = require("path");  //EJS setup
const methodOverride = require("method-override"); //put request Update route
const ejsMate = require("ejs-mate");  //EJS-mate for create templates/layouts
const wrapAsync = require("./utils/wrapAsync.js");  //Import wrapAsync utility function
const ExpressError = require("./utils/ExpressError.js");  //Import ExpressError class

const MONGO_URL = "mongodb://127.0.0.1:27017/airbnb";
main()
.then(() => {
    console.log("connencted to DB");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect(MONGO_URL);
}

//EJS setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended:true}));  //req mai aane wala data parse ho paye
app.use(methodOverride("_method"));  
app.engine("ejs",ejsMate); // includes ejs-mate
app.use(express.static(path.join(__dirname, "/public"))); //for use static files


//1-Basic API 
app.get("/", (req,res) => {
    res.send("Hi,I am Root!");
});

//3-Index Route
app.get("/listings", wrapAsync(async (req,res) => {

    let allListings = await Listing.find({});
    res.render("listings/index.ejs", {allListings});

}) );

//4-New Route 

//we are writing this route before show route bcz in show route we pass id  /listings/:id
// like this app.js trying to find id in /listings/new
//it is considering id=new 

app.get("/listings/new", (req,res) => {
    res.render("listings/new.ejs");
});

//3.2-Show Route
app.get("/listings/:id", wrapAsync(async (req,res) => {

    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs", {listing});

})  );

//4.2 - Create route
// Wrap the async route handler with wrapAsync to handle errors automatically

app.post("/listings", wrapAsync(async (req,res,next) => {

       if(!req.body.listing) {
        throw new ExpressError(400, "Sent valid data for listing!");
       }
    
       const newListing = new Listing(req.body.listing);
        await newListing.save();
        res.redirect("/listings");
    
})  );

//5-Edit Route
app.get("/listings/:id/edit", wrapAsync(async (req,res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs",{ listing });
})  );

//5.2-Update Route
app.put("/listings/:id", wrapAsync(async (req,res) => {

    if(!req.body.listing) {
        throw new ExpressError(400, "Sent valid data for listing!");
       }
       
    let { id } = req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listing});

    res.redirect(`/listings/${id}`);
})  );

//6- Delete Route
app.delete("/listings/:id", wrapAsync(async (req,res) => {

    let { id } = req.params;
    let deletedL = await Listing.findByIdAndDelete(id);
    console.log(deletedL);
    res.redirect("/listings");

})  );


//2-Testing API
// app.get("/testListing", async (req,res) => {

//     let sampleListing = new Listing({
//         title: "My Villa",
//         description: "By the beach",
//         price: 1200,
//         location: "Calln, Goa",
//         country: "India",
//     });
//     await sampleListing.save();
//     console.log("Sample saved");
//     res.send("Done testing");
// });

//Standard response for all incoming requests (wrong path req)

app.all("/{*splat}", (req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});



// Middleware for handling errors
app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong!" } = err;
    res.status(statusCode).send(message);
});



app.listen(8080, () => {
    console.log("server is listening on port 8080");
});