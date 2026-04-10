const jwt = require('jsonwebtoken');

const generateToken = (user) => {
  try {
    const token = jwt.sign( { email: user.email, id: user._id }, process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    return token;
  } catch (err) {
    console.error("Error generating token:", err);
    return null;
  }
};

module.exports = generateToken;