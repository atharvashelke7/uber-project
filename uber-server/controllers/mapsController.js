const { validationResult } = require("express-validator");
const {
  getAddressCoordinate,
  getDistanceTimeService,
  getAutoCompleteSuggestionsService,
} = require("../services/mapService");

const getCoordinatesController = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Validation failed",
        errors: errors.array(),
        success: false,
      });
    }

    const { address } = req.query;

    if (!address || address === "") {
      return res
        .status(400)
        .json({ error: "Address query parameter is required" });
    }

    const coords = await getAddressCoordinate(address);

    if (!coords) {
      return res.status(500).json({ error: "Failed to fetch coordinates" });
    }

    return res.status(200).json({
      coordinates: coords,
      success: true,
    });
  } catch (error) {
    console.error("Error in getCoordinatesController:", error.message);
    return res.status(500).send({
      message: error.message,
      success: false,
    });
  }
};

const getDistanceTime = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    const { origin, destination } = req.query;

    const distanceTime = await getDistanceTimeService(origin, destination);

    res.status(200).send(distanceTime);
  } catch (error) {
    res.status(404).send({
      message: error.message,
      success: false,
    });
  }
};

const getAutoCompleteSuggestions = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { input } = req.query;

    const suggestions = await getAutoCompleteSuggestionsService(input);

    res.status(200).send(suggestions);
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Internal Server error" });
  }
};

module.exports = {
  getCoordinatesController,
  getDistanceTime,
  getAutoCompleteSuggestions,
};
