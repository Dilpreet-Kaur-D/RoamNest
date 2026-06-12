const express = require("express");
const router = express.Router({ mergeParams: true });
const User = require("../models/user");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware");
const userController = require("../controller/users");

//Signup Route to render form and register user using user.register method
router.route("/signup")
    .get(userController.renderSignUpForm)
    .post(wrapAsync(userController.signUp));

//Login Route to render form and  to autenticate user that it is unique and registered and redirect to same path which user want to access beforer login-
router.route("/login")
    .get(userController.renderLoginForm)
    .post(saveRedirectUrl,
        passport.authenticate('local', {
            failureRedirect: '/login',
            failureFlash: true,
        }),
        //if this is successful only then below code executed
        userController.login);


//Logout Route --------------------
router.get("/logout", userController.logout);

module.exports = router;