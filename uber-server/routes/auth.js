const router = require("express").Router();
const { body } = require("express-validator");
const { signUp, loginUser } = require("../controllers/authController");

router.post(
  "/signup",
  [
    body("emailId").isEmail().withMessage("Invalid Email"),

    body("firstName")
      .isLength({ min: 3 })
      .withMessage("First name must be at least 3 characters long"),

    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),
  ],
  signUp
);

router.post("/login", loginUser);

module.exports = router;
