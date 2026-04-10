const GoogleStrategy = require("passport-google-oauth20").Strategy;
const passport = require("passport");
// require('dotenv').config();

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL
  },
  (accessToken, refreshToken, profile, cb) => {
    // In a real app, you'd find or create a user in your database
    // const user = {
    //   id: profile.id,
    //   displayName: profile.displayName,
    //   email: profile.emails[0].value,
    //   provider: 'google'
    // };
   
    return cb(null, profile);
  }
));

// Serialize user for session
passport.serializeUser((user, done) => {
  done(null, user);
});

// Deserialize user from session
passport.deserializeUser((user, done) => {
  done(null, user);
});