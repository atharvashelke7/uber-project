const Captain = require("../model/captain"); // Adjust path as needed
const { validationResult } = require("express-validator");
const blackListTokenModel = require("../model/blackList");

const registerCaptain = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: errors.array(),
      });
    }

    const {
      firstName,
      lastName,
      email,
      password,
      vehicle: { color, plate, capacity, vehicleType },
    } = req.body;

    // Check if captain already exists
    const existingCaptain = await Captain.findOne({ email });
    if (existingCaptain) {
      return res.status(409).json({
        success: false,
        message: "Captain already exists with this email",
      });
    }

    // Hash the password using the static method
    const hashedPassword = await Captain.hashPassword(password);

    // Create new captain
    const newCaptain = new Captain({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      vehicle: {
        color,
        plate: plate.toUpperCase(), // Ensure uppercase
        capacity,
        vehicleType,
      },
    });

    // Save captain to database
    await newCaptain.save();

    // Generate auth token
    const token = newCaptain.generateAuthToken();

    // Remove password from response
    const captainResponse = newCaptain.toObject();
    delete captainResponse.password;

    res.status(201).json({
      success: true,
      message: "Captain registered successfully",
      data: {
        captain: captainResponse,
        token,
      },
    });
  } catch (error) {
    console.error("Captain registration error:", error);

    // Handle mongoose validation errors
    if (error.name === "ValidationError") {
      const validationErrors = Object.values(error.errors).map((err) => ({
        field: err.path,
        message: err.message,
      }));

      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validationErrors,
      });
    }

    // Handle duplicate key error (email already exists)
    if (error.code === 11000) {
      // Check if it's the corrupted index issue
      if (error.keyPattern && error.keyPattern.emai) {
        return res.status(500).json({
          success: false,
          message: "Database index error. Please contact administrator.",
          error: "Corrupted email index detected",
        });
      }

      return res.status(409).json({
        success: false,
        message: "Captain already exists with this email",
      });
    }

    // Handle other errors
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

const loginCaptain = async (req, res) => {
  try {
    const { email, password } = req.body;

    const captain = await Captain.findOne({ email }).select("+password"); // finding the user inside db

    if (!captain) {
      return res.status(401).send({
        message: "Invalid email or password",
        success: false,
      });
    }

    const isMatch = await captain.comparePassword(password); //  comparing the password

    if (!isMatch) {
      return res.status(401).send({
        message: "Invalid email or password",
        success: false,
      });
    }

    const token = captain.generateAuthToken(); // generating the auth token

    res.cookie("token", token);

    res.status(200).send({
      message: "Captain logged in Successfully",
      success: true,
      captain: captain,
      token: token,
    });
  } catch (error) {
    res.status(401).send({
      message: error.message,
      success: false,
    });
  }
};

const getCaptainProfile = async (req, res) => {
  try {
    const captain = req.captain;
    res.status(200).send({
      message: "Get Captain profile",
      success: true,
      captain: captain,
    });
  } catch (error) {
    res.status(401).send({
      message: error.message,
      success: false,
    });
  }
};

const logoutCaptain = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    const token =
      req.cookies.token ||
      (authHeader &&
        authHeader.startsWith("Bearer ") &&
        authHeader.split(" ")[1]);

    if (!token) {
      return res.status(401).send({
        message: "Token not found",
        success: false,
      });
    }

    await blackListTokenModel.create({ token });

    res.cookie("token", null, {
      expires: new Date(Date.now()),
    });

    return res.status(200).send({
      message: "Captain logged out successfully",
      success: true,
    });
  } catch (error) {
    return res.status(500).send({
      message: error.message || "Internal server error",
      success: false,
    });
  }
};

module.exports = {
  registerCaptain,
  loginCaptain,
  getCaptainProfile,
  logoutCaptain,
};
