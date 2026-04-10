const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  if (!req.cookies || !req.cookies.token) {
    return res.status(401).json({ loggedIn: false });
  }

  try {
    const decoded = jwt.verify(
      req.cookies.token,
      process.env.JWT_SECRET // keep this same everywhere
    );

    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ loggedIn: false });
  }
};