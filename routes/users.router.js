const { Router } = require("express");
const passport = require("passport");
const authorization = require("../middlewares/auth.middleware");
const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} = require("../controllers/users.controller");

const router = Router();

router.use(passport.authenticate("current", { session: false }));

router.get("/", authorization("admin"), getUsers);
router.get("/:uid", authorization("admin"), getUserById);
router.post("/", authorization("admin"), createUser);
router.put("/:uid", authorization("admin"), updateUser);
router.delete("/:uid", authorization("admin"), deleteUser);

module.exports = router;