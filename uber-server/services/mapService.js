const axios = require("axios");
const captainModel = require("../model/captain");

const getAddressCoordinate = async (address) => {
  const apiKey = process.env.GOOGLE_MAPS_API?.trim();

  if (!apiKey) {
    throw new Error("Google Maps API key not found");
  }

  if (!address || typeof address !== "string") {
    throw new Error("Invalid address format");
  }

  const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
    address
  )}&key=${apiKey}`;

  try {
    const response = await axios.get(url);
    const data = response.data;

    if (data.status === "OK" && data.results.length > 0) {
      return data.results[0].geometry.location; //
    } else {
      console.error("Geocoding failed:", data.status);
      return null;
    }
  } catch (error) {
    console.error("Axios error:", error.message);
    throw error; // Let the controller handle it
  }
};

const getDistanceTimeService = async (origin, destination) => {
  if (!origin || !destination) {
    throw new Error("Origin and destination are required");
  }

  const apiKey = process.env.GOOGLE_MAPS_API;
  if (!apiKey) {
    throw new Error("Google Maps API key is missing");
  }

  const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(
    origin
  )}&destinations=${encodeURIComponent(destination)}&key=${apiKey}`;

  try {
    const response = await axios.get(url);

    if (response.data.status === "OK") {
      if (response.data.rows[0].elements[0].status === "ZERO_RESULTS") {
        // Fixed 'element' to 'elements'
        throw new Error("No routes found");
      }

      return response.data.rows[0].elements[0]; // Fixed 'element' to 'elements'
    } else {
      throw new Error(`Google Maps API error: ${response.data.status}`);
    }
  } catch (error) {
    console.error("Error in getDistanceTimeService:", error);
    throw error; // Fixed 'err' to 'error' (was undefined)
  }
};

const getAutoCompleteSuggestionsService = async (input) => {
  if (!input) {
    throw new Error("Query is required");
  }

  const apiKey = process.env.GOOGLE_MAPS_API;

  const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json`;

  try {
    const response = await axios.get(url, {
      params: {
        input: input,
        key: apiKey,
      },
    });

    if (response.data.status === "OK") {
      return response.data.predictions;
    } else {
      throw new Error(`API error: ${response.data.status}`);
    }
  } catch (error) {
    console.error("Error fetching autocomplete suggestions:", error.message);
    throw error;
  }
};

const getCaptainsInTheRadius = async (lat, lng, radius) => {
  // radius in km

  const captains = await captainModel.find({
    location: {
      $geoWithin: {
        $centerSphere: [[lat, lng], radius / 6378.1], // Convert radius to radians
      },
    },
  });

  return captains;
};

module.exports = {
  getAddressCoordinate,
  getDistanceTimeService,
  getAutoCompleteSuggestionsService,
  getCaptainsInTheRadius,
};
