if (process.env.NODE_ENV != "production") {
  require('dotenv').config();
}
// NODE_ENV is an environment variable that tells your app which environment it is running in.which can be -development or production or test.
// NODE_ENV is usually undefined unless you set it.
// console.log(process.env.SECRET);

const express = require("express");
const app = express();
const mongoose = require("mongoose");
// const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
// now we are moving are db to cloud
const dbUrl = process.env.ATLASDB_URL

const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/expressError.js");
const { listingSchema, reviewSchema } = require("./schema.js");//for joi
const Review = require("./models/review.js");
const session = require("express-session");
const {MongoStore} = require('connect-mongo');
// to store the session info imp for production
const flash = require("connect-flash");
const passport = require("passport");//express compatible authentication middleware
const LocalStrategy = require("passport-local");//helps signin as username and password
const User = require("./models/user.js");


//-------------------------------------------
const homeController = require("./controller/home.js");
const listingRouter = require("./Routes/listing.js");
const reviewRouter = require("./Routes/review.js");
const userRouter = require("./Routes/user.js");

//-----------------------------------------------
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "/public")));
// use ejs-locals for all ejs templates:
app.engine('ejs', ejsMate);

//INTIAL SETUP ---------------------------------------------------------
//before connecting to mongoose always test mongodb in terminal and test mongoshell atleat once
main()
  .then(() => { console.log("connected to DB"); })
  .catch(err => console.log(err));

async function main() {
  // await mongoose.connect(MONGO_URL);
  await mongoose.connect(dbUrl);
}



//-------------------------------------------------------------
//Session
// console.log("dbUrl =", dbUrl);
console.log("MongoStore =", MongoStore);
//1.storage  for sessions specially for production level code
const store=MongoStore.create(
  {
    mongoUrl: dbUrl,//where db is stored
    crypto: {
      secret: process.env.SECRET
    },
    touchAfter: 24 * 36000,
  }
)

store.on("error",(err)=>{
  console.log("ERROR in MONGO SESSION STORE",err);
})
// we will pass this store info to session
const sessionOptions = {
  
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  //we can set the expiray date of cookie
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,//for security to reduce damage from cross scripting attacks.Only HTTP requests can access cookie.NOT browser JavaScript.
    //XSS = “Attacker injects JS into your website throgh user input methods”
  },
  store
};

app.use(session(sessionOptions));//if connect.sid is visible it means sessions are working
app.use(flash());//use it before routes and after session

//configuring strategies for passport
app.use(passport.initialize());
app.use(passport.session());//This tells Passport to use session data to remember logged-in users.
passport.use(new LocalStrategy(User.authenticate()));
//Use username and password (Local Strategy) to log users in, and use User.authenticate() method which is static method to check whether the username and password are correct
// use static serialize and deserialize of model for passport session support
passport.serializeUser(User.serializeUser());//store user related info in session
passport.deserializeUser(User.deserializeUser());//removing info of user from session

//flash is created in listing in Routes
app.use((req, res, next) => {
  // res.locals is an object used to pass data from Express middleware/routes to your views (EJS)
  // Middleware/Route  --->  res.locals  --->  EJS Template
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;//data of current user
  next();
})
//-----------------------------------------------
//demo user-trying to create new user and store in db
// app.get("/demouser",async(req,res)=>{
// let fakeUser=new User({
// email:"student@gmail.com",
// username:"Dilu"
// });
// //register(user, password, cb) Convenience method to register a new user instance with a given password. Checks if username is unique.
// let registeredUser=await User.register(fakeUser,"helloworld");
// res.send(registeredUser);
// });

//-----------------------------------------------
// Footer
app.get("/privacy", (req, res) => {
    res.render("privacy.ejs");
});

app.get("/terms", (req, res) => {
    res.render("terms.ejs");
});

// Home route
app.get("/", homeController.home);


//links for Routes
app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);
//-----------------------------------------------


//Middlewares



//Page not Found
app.use((req, res, next) => {
  next(new ExpressError(404, "Page not Found!"));
});


app.use((err, req, res, next) => {
  console.log(err);
  let { statusCode = 500, message = "Some Error Occurred" } = err;
  res.status(statusCode).render("error.ejs", { message });
  // res.status(statusCode).send(message);
});

//---------------------------------------------------------------
app.listen(8080, () => { console.log("server is listening to port 8080") });


