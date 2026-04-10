require('dotenv').config();
require('./config/mongodbConection');
require("./auth/google"); // Ensure Google strategy is configured
const userRoutes = require('./router/userRouter');  
const express = require('express');
const app = express();
const cors = require('cors');
const cookieParser = require('cookie-parser');
const PORT = process.env.PORT || 3000;
const passport = require('passport');
const googleStrategy = require('passport-google-oauth20').Strategy;
const session = require('express-session');
const twilio = require('twilio');


// Initialize Passport
app.use(session({
  secret: 'secretkey',
  resave: false,
  saveUninitialized: true,
}));
app.use(passport.initialize());
app.use(passport.session());

// Configure Google OAuth 2.0 strategy


// Middleware to parse JSON
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:3000', 
    credentials: true, // Allow cookies to be sent
}));


const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client =new twilio(accountSid, authToken); 

app.post('/send-otp', async (req, res) => {
    const { to, message } = req.body;
    try {
      const result = await client.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: to
      });
      res.json({ success: true, messageSid: result.sid });
    } catch (error) {
      console.error('Error sending OTP:', error);
      res.status(500).json({ error: 'Failed to send OTP' });
    }
  });
app.use('/user', userRoutes)

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});