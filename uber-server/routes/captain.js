const router = require("express").Router();
const { authCaptain } = require("../middlewares/authMiddleware");

const {
  registerCaptain,
  loginCaptain,
  getCaptainProfile,
  logoutCaptain,
} = require("../controllers/captainController");
router.post("/register", registerCaptain);
router.post("/login", loginCaptain);
router.get("/captainProfile", authCaptain, getCaptainProfile);
router.post("/logout", authCaptain, logoutCaptain);

module.exports = router;
