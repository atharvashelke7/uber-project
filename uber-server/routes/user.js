const router = require("express").Router();
const { authUser } = require("../middlewares/authMiddleware");
const { getUserProfile, logout } = require("../controllers/userController");

router.get("/profile", authUser, getUserProfile);
router.post("/logout", authUser, logout);

module.exports = router;
