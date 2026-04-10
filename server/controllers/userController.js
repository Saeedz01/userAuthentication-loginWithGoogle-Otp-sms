const userModel = require("../models/userModel");
const userDetailsModel = require("../models/userDetails");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");
const nodemailer = require("nodemailer");
const crypto = require("crypto");

// Configure nodemailer transporter
const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
const generateOTP = () => {
  return crypto.randomInt(100000, 999999).toString();
};

// Create a new user
module.exports.userSignup = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    console.log(req.body);

    const existing = await userModel.findOne({ $or: [{ email }, { name }] });
    if (existing) {
      return res.status(400).json({ message: "User already exists." });
    }
    otp = generateOTP();
    const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // OTP valid for 10 minutes

    // Save OTP and expiration to user document
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const user = await userModel.create({
      name,
      email,
      phone,
      password: hash,
      otp,
      otpExpiresAt,
    });

    // Generate JWT
    const token = generateToken(user);

    // Send cookie securely
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // Set to true in production with HTTPS
      sameSite: "lax",
    });
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your OTP Code",
      text: `Your OTP code is ${otp}. It is valid for 10 minutes.`,
    });
    return res.status(201).json({
      message: "user registered successfully please verify your email",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
      success: true,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server Side Error" });
  }
};

module.exports.verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found." });
    }
    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP." });
    }
    if (user.otpExpiresAt < new Date()) {
      return res.status(400).json({ message: "OTP has expired." });
    }

    // Mark user as verified
    user.isVerified = true;
    user.otp = undefined;
    user.otpExpiresAt = undefined;
    await user.save();

    return res.status(200).json({ message: "OTP verified successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Side Error" });
  }
};

module.exports.resendOTP = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found." });
    } else if (user.isVerified) {
      return res.status(400).json({ message: "User is already verified." });
    }
    const otp = generateOTP();
    const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // OTP valid for 10 minutes

    // Update user document with new OTP and expiration
    user.otp = otp;
    user.otpExpiresAt = otpExpiresAt;
    await user.save();

    // Send OTP via email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your OTP Code",
      text: `Your OTP code is ${otp}. It is valid for 10 minutes.`,
    });

    return res.status(200).json({ message: "OTP resent successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Side Error" });
  }
};

module.exports.userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Invalid email or password." });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password." });
    }
    if (!user.isVerified) {
      // (Optional) Generate new OTP here
      const otp = generateOTP();
      user.otp = otp;
      user.otpExpiry = Date.now() + 5 * 60 * 1000;
      await user.save();
      // Send OTP email (nodemailer)
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Your OTP Code",
        text: `Your OTP code is ${otp}. It is valid for 10 minutes.`,
      });

      return res.status(200).json({
        success: false,
        message: "please verify OTP sent to your email",
        user: {
          email: email,
          isVerified: false,
        },
      });
    }

    // Generate JWT
    const token = generateToken(user);

    // Send cookie securely
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    return res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      success: true,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Side Error" });
  }
};

module.exports.logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  return res.status(200).json({ message: "Logged out successfully" });
};

module.exports.userDetails = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      address,
      city,
      zip,
      username,
      password,
      role,
    } = req.body;
    // console.log(req.file);
    const userDetails = await userDetailsModel.create({
      profileImage: req.file
        ? { data: req.file.buffer, contentType: req.file.mimetype }
        : null,
      firstName,
      lastName,
      email,
      address,
      city,
      zip,
      username,
      password,
      role,
    });
    res
      .status(201)
      .json({ message: "User details saved successfully", userDetails });
  } catch (error) {
    console.error(error);
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ message: "Email or username already exists" });
    }
    res.status(500).json({ message: "Failed to save user details" });
  }
};

module.exports.getUserDetails = async (req, res) => {
  try {
    const users = await userDetailsModel.find();
    const updatedUsers = users.map((user) => {
      let base64Image = null;

      if (user.profileImage?.data) {
        base64Image = user.profileImage?.data.toString("base64");
        base64Image = `data:${user.profileImage.contentType};base64,${base64Image}`;
      }
      return {
        ...user._doc,
        profileImage: base64Image,
      };
    });
    res.status(200).json(updatedUsers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch user details" });
  }
};

module.exports.deleteUserDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await userDetailsModel.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete user details" });
  }
};

module.exports.updateUserDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const updatedUser = await userDetailsModel.findByIdAndUpdate(
      id,
      {
        ...updates,
        profileImage: req.file
          ? { data: req.file.buffer, contentType: req.file.mimetype }
          : undefined,
      },
      { new: true },
    );
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Convert profileImage to base64 for response
    let base64Image = null;
    if (updatedUser.profileImage?.data) {
      base64Image = updatedUser.profileImage.data.toString("base64");
      base64Image = `data:${updatedUser.profileImage.contentType};base64,${base64Image}`;
    }

    const userWithBase64 = {
      ...updatedUser._doc,
      profileImage: base64Image,
    };

    res.status(200).json({
      message: "User updated successfully",
      updatedUser: userWithBase64,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update user details" });
  }
};

// google authentication
module.exports.authCallback = (req, res) => {
  // req.user from Google (Passport)
  const token = generateToken(req.user);
  res.cookie("token", token, {
    httpOnly: true,
    secure: false, // dev me, prod me true + https
    sameSite: "lax",
  });

  // redirect frontend
  res.redirect("http://localhost:3000");
};
