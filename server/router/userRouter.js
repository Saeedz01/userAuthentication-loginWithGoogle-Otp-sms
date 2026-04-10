const express = require("express");
const router = express.Router();
const { userSignup,verifyOTP,resendOTP, userLogin, logout, userDetails,getUserDetails,deleteUserDetails, updateUserDetails,authCallback } = require("../controllers/userController");
const  isloggedin  = require("../middlewares/isLoggedin");
const upload = require("../config/multer");
const passport = require("passport");

// User registration route
router.post("/signup", userSignup);
router.post("/verify-otp", verifyOTP);
router.post("/resend-otp", resendOTP);
router.post("/login", userLogin);
router.post("/logout", logout);
router.get("/check-login", isloggedin, (req, res) => {

    res.json({
        loggedIn: true,
        user: req.user
    });
});

router.post("/userDetails",upload.single("profileImage"), userDetails);
router.get("/userDetails", getUserDetails);
router.delete("/deluserDetails/:id", deleteUserDetails);
router.put("/updateUserDetails/:id", upload.single("profileImage"), updateUserDetails);


// Google OAuth routes
router.get("/auth/google", passport.authenticate("google", { scope: ["profile", "email"] }));
router.get("/auth/google/callback", passport.authenticate("google", { failureRedirect: "/login" }), authCallback);

module.exports = router;