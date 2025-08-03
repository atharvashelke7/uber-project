const { body, query } = require("express-validator");
const router = require("express").Router();
const {
  createRide,
  getFares,
  confirmRide,
  startRide,
  endRide,
} = require("../controllers/rideController");
const { authUser, authCaptain } = require("../middlewares/authMiddleware");

router.post(
  "/create-ride",
  body("pickup")
    .isString()
    .isLength({ min: 3 })
    .withMessage("Invalid pickup address"),
  body("destination")
    .isString()
    .isLength({ min: 3 })
    .withMessage("invalid destination address"),
  body("vehicleType")
    .isString()
    .isIn(["auto", "car", "motorcycle"])
    .withMessage("Invalid vehicleType"),
  authUser,
  createRide
);

router.get(
  "/get-fare",
  query("pickup").isString().isLength({ min: 3 }).withMessage("Invalid pickup"),
  query("destination")
    .isString()
    .isLength({ min: 3 })
    .withMessage("Invalid destination"),
  authUser,
  getFares
);

router.post(
  "/confirm-ride",
  authCaptain,
  body("rideId").isMongoId().withMessage("Invalid ride ID"),
  confirmRide
);

router.get(
  "/start-ride",
  authCaptain,
  query("rideId").isMongoId().withMessage("Invalid ride ID"),
  query("otp")
    .isString()
    .isLength({ min: 6, max: 6 })
    .withMessage("Invalid OTP"),
  startRide
);

router.post(
  "/end-ride",
  authCaptain,
  body("rideId").isMongoId().withMessage("Invalid ride ID"),
  endRide
);

module.exports = router;
