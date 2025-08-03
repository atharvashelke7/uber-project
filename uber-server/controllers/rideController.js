const { validationResult } = require("express-validator");
const {
  createRideService,
  getFare,
  confirmRideService,
  startRideService,
  endRideService
} = require("../services/rideServices");
const mapService = require("../services/mapService");
const { runAllChains } = require("express-validator/lib/utils");
const { sendMessageToSocketId } = require("../socket");
const rideModel = require("../model/ride");

const createRide = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).send({ errors: errors.array() });
  }

  try {
    const { pickup, destination, vehicleType } = req.body;

    // Assuming user is attached by auth middleware
    const ride = await createRideService({
      user: req.user._id,
      pickup,
      destination,
      vehicleType,
    });

    // Get pickup coordinates
    const pickUpCoordinates = await mapService.getAddressCoordinate(pickup);

    console.log("Pickup Coordinates:", pickUpCoordinates);

    if (!pickUpCoordinates?.lat || !pickUpCoordinates?.lng) {
      return res.status(400).send({
        message: "Invalid pickup coordinates",
        success: false,
      });
    }

    // Find captains in the radius
    const captainsInRadius = await mapService.getCaptainsInTheRadius(
      pickUpCoordinates.lat,
      pickUpCoordinates.lng,
      50
    );

    ride.otp = "";

    const rideWithUser = await rideModel
      .findOne({ _id: ride._id })
      .populate("user");

    console.log("Nearby Captains:", captainsInRadius);

    await Promise.all(
      captainsInRadius.map((captain) => {
        if (captain?.socketId) {
          sendMessageToSocketId(captain.socketId, {
            event: "new-ride",
            data: rideWithUser,
          });
        }
      })
    );
    res.status(201).send({
      message: "Ride created successfully",
      success: true,
      ride,
      nearbyCaptains: captainsInRadius, // Optional: include this in response
    });
  } catch (error) {
    console.error("Ride creation error:", error);
    return res.status(400).send({
      message: error.message,
      success: false,
    });
  }
};

const getFares = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { pickup, destination } = req.query;

    const fare = await getFare(pickup, destination);

    res.status(200).json(fare);
  } catch (error) {
    res.status(500).send({
      message: error.message,
      success: false,
    });
  }
};

const confirmRide = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).send({ errors: errors.array() });
  }

  try {
    const { rideId } = req.body;

    const ride = await confirmRideService({ rideId, captain: req.captain });

    if (ride?.user?.socketId) {
      sendMessageToSocketId(ride.user.socketId, {
        event: "ride-confirmed",
        data: ride,
      });
    } else {
      console.warn(
        "User socketId not found. Ride confirmation not sent via socket."
      );
    }

    res.status(200).send({
      message: "Ride confirmed successfully",
      success: true,
      ride: ride,
    });
  } catch (error) {
    console.error("Error confirming ride:", error);
    return res.status(400).send({
      message: error.message,
      success: false,
    });
  }
};

const startRide = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { rideId, otp } = req.query;

    const ride = await startRideService({ rideId, otp, captain: req.captain });

    return res.status(200).json({
      message: "Ride started successfully",
      success: true,
      data: ride,
    });
  } catch (error) {
    console.error("Start Ride Error:", error.message);
    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

const endRide = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { rideId } = req.body;

    if (!rideId) {
      return res.status(400).json({ message: "Ride ID is required" });
    }

    const ride = await endRideService({ rideId, captain: req.captain });

    sendMessageToSocketId(ride.user.socketId, {
      event: "ride-ended",
      data: ride,
    });

    return res.status(200).json({
      message: "Ride ended successfully",
      success: true,
      data: ride,
    });
  } catch (error) {
    console.error("End Ride Error:", error.message);
    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

module.exports = { createRide, getFares, confirmRide, startRide, endRide };
