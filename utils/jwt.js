const jwt = require("jsonwebtoken");

const PRIVATE_KEY = process.env.JWT_PRIVATE_KEY;

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      role: user.role
    },
    PRIVATE_KEY,
    { expiresIn: "1h" }
  );
};

module.exports = {
  generateToken,
  PRIVATE_KEY
};