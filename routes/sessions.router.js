const { Router } = require("express");
const passport = require("passport");
const {
  registerUser,
  loginUser,
  currentUser,
  logoutUser
} = require("../controllers/sessions.controller");

const router = Router();

router.post(
  "/register",
  passport.authenticate("register", { session: false }),
  registerUser
);

router.post(
  "/login",
  passport.authenticate("login", { session: false }),
  loginUser
);

router.get(
  "/current",
  passport.authenticate("current", { session: false }),
  currentUser
);

router.post(
  "/logout",
  passport.authenticate("current", { session: false }),
  logoutUser
);

module.exports = router;