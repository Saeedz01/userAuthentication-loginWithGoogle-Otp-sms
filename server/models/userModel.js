const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minLength: 2,
    maxLength: 100
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
      validator: function(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      },
      message: 'Please enter a valid email address'
    }
  },
  
  password: {
    type: String,
    required: true,
    minLength: 6
  },
  otp: {
    type: String,
    required: false
  },
  otpExpiresAt: {
    type: Date,
    required: false
  },
  isVerified: {
    type: Boolean,
    default: false
  }
 
},
   { timestamps: true }
);

module.exports = mongoose.model("user", userSchema);