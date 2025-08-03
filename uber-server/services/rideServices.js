const rideModel = require("../model/ride");
const { sendMessageToSocketId } = require("../socket");
const mapService = require("./mapService");
const crypto = require("crypto");

async function getFare(pickup, destination) {
  if (!pickup || !destination) {
    throw new Error("Pickup and destination are required");
  }

  // Get distance and time information from map service
  const distanceTime = await mapService.getDistanceTimeService(
    pickup,
    destination
  );

  // Validate the distanceTime response
  if (!distanceTime || !distanceTime.distance || !distanceTime.duration) {
    throw new Error("Could not calculate route information");
  }

  // Extract numerical values (assuming distance is in km and duration in minutes)
  const distanceInKm = parseFloat(distanceTime.distance.value) / 1000; // Convert meters to km
  const durationInMinutes = parseFloat(distanceTime.duration.value) / 60; // Convert seconds to minutes

  // Fare structure
  const baseFare = {
    auto: 30,
    car: 50,
    motorcycle: 20,
  };

  const perKmRate = {
    auto: 10,
    car: 15,
    motorcycle: 8,
  };

  const perMinuteRate = {
    auto: 2,
    car: 3,
    motorcycle: 1.5,
  };

  // Calculate fares for each vehicle type
  const fare = {
    auto: Math.round(
      baseFare.auto +
        distanceInKm * perKmRate.auto +
        durationInMinutes * perMinuteRate.auto
    ),
    car: Math.round(
      baseFare.car +
        distanceInKm * perKmRate.car +
        durationInMinutes * perMinuteRate.car
    ),
    motorcycle: Math.round(
      baseFare.motorcycle +
        distanceInKm * perKmRate.motorcycle +
        durationInMinutes * perMinuteRate.motorcycle
    ),

    // Additional information that might be useful
    distance: distanceInKm.toFixed(2) + " km",
    duration: Math.round(durationInMinutes) + " mins",
    currency: "INR", // Assuming Indian Rupees, change as needed
  };

  return fare;
}

function getOtp(length = 6) {
  if (length < 4 || length > 8) {
    throw new Error("OTP length should be between 4 and 8 digits");
  }

  // Ensure leading zeros are included by padding if necessary
  const min = Math.pow(10, length - 1);
  const max = Math.pow(10, length) - 1;
  return crypto
    .randomInt(min, max + 1)
    .toString()
    .padStart(length, "0");
}

const createRideService = async ({
  user,
  pickup,
  destination,
  vehicleType,
  otp,
}) => {
  // Validate all required fields
  if (!user || !pickup || !destination || !vehicleType) {
    throw new Error("User, pickup, destination, and vehicleType are required");
  }

  // Validate vehicle type
  const validVehicleTypes = ["auto", "car", "motorcycle"];
  if (!validVehicleTypes.includes(vehicleType)) {
    throw new Error(
      `Invalid vehicle type. Must be one of: ${validVehicleTypes.join(", ")}`
    );
  }

  // Calculate fare
  const fare = await getFare(pickup, destination);

  // Generate OTP if not provided (you might want to remove this if OTP should always come from client)
  const rideOtp = otp || getOtp(6);

  // Create ride
  const ride = await rideModel.create({
    user,
    pickup,
    destination,
    vehicleType, // Added vehicleType to the document
    otp: rideOtp,
    fare: fare[vehicleType],
    status: "pending", // Recommended to include initial status
    createdAt: new Date(), // Recommended to track creation time
  });

  return ride;
};

const confirmRideService = async ({ rideId, captain }) => {
  if (!rideId) throw new Error("Ride ID is required");
  if (!captain || !captain._id) throw new Error("Captain data is missing");

  const captainId = captain._id.toString();
  console.log("Confirming ride with ID:", rideId, "for captain ID:", captainId);

  await rideModel.findOneAndUpdate(
    { _id: rideId },
    {
      status: "accepted",
      captain: captain._id,
    }
  );

  const ride = await rideModel
    .findOne({ _id: rideId })
    .populate("user")
    .populate("captain")
    .select("+otp");

  if (!ride) throw new Error("Ride not found");

  return ride;
};

const startRideService = async ({ rideId, otp }) => {
  if (!rideId || !otp) {
    throw new Error("Ride ID and OTP data are required");
  }

  const ride = await rideModel
    .findOne({ _id: rideId })
    .populate("user")
    .populate("captain")
    .select("+otp");

  if (!ride) {
    throw new Error("Invalid ride ID");
  }

  if (ride.status !== "accepted") {
    throw new Error("Ride is not in an accepted state");
  }

  if (ride.otp.toString() !== otp.toString()) {
    throw new Error("Invalid OTP");
  }

  await rideModel.findByIdAndUpdate(rideId, { status: "ongoing" });

  const updatedRide = await rideModel
    .findById(rideId)
    .populate("user")
    .populate("captain");

  sendMessageToSocketId(updatedRide.user.socketId, {
    event: "ride-started",
    data: updatedRide,
  });

  return updatedRide;
};

const endRideService = async ({ rideId, captain }) => {
  if (!rideId) {
    throw new Error("Ride ID is required");
  }

  if (!captain || !captain._id) {
    throw new Error("Captain data is missing");
  }

  const ride = await rideModel
    .findOne({ _id: rideId, captain: captain._id })
    .populate("user")
    .populate("captain")
    .select("+otp");

  if (!ride) {
    throw new Error("Invalid ride ID");
  }

  if (ride.status !== "ongoing") {
    throw new Error("Ride is not in an ongoing state");
  }

  await rideModel.findByIdAndUpdate(
    {
      _id: rideId,
    },
    {
      status: "completed",
    }
  );

  return ride;
};

module.exports = {
  createRideService,
  getFare,
  confirmRideService,
  startRideService,
  endRideService,
};
