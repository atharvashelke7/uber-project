const User = require("../model/user");
const blackListTokenModel = require("../model/blackList");
const jwt = require("jsonwebtoken");
const Captain = require("../model/captain");

const authUser = async (req, res, next) => {
  try {
    // Extract token from cookies or authorization header
    let token;

    if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    } else if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        message: "Access denied. No token provided.",
        success: false,
      });
    }

    // Check if token is blacklisted
    const isBlackListToken = await blackListTokenModel.findOne({
      token: token,
    });

    if (isBlackListToken) {
      return res.status(401).json({
        message: "Token has been blacklisted",
        success: false,
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find user by ID from token
    const user = await User.findById(decoded._id).select("-password");

    if (!user) {
      return res.status(401).json({
        message: "User not found",
        success: false,
      });
    }

    // Attach user to request object
    req.user = user;
    next();
  } catch (error) {
    console.error("Auth User Error:", error);

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        message: "Invalid token",
        success: false,
      });
    }

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Token expired",
        success: false,
      });
    }

    return res.status(401).json({
      message: "Authentication failed",
      success: false,
    });
  }
};

const authCaptain = async (req, res, next) => {
  try {
    // Extract token from cookies or authorization header
    let token;

    if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    } else if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        message: "Access denied. No token provided.",
        success: false,
      });
    }

    // Check if token is blacklisted
    const isBlackListToken = await blackListTokenModel.findOne({
      token: token,
    });

    if (isBlackListToken) {
      return res.status(401).json({
        message: "Token has been blacklisted",
        success: false,
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find captain by ID from token
    const captain = await Captain.findById(decoded._id);

    if (!captain) {
      return res.status(401).json({
        message: "Captain not found",
        success: false,
      });
    }

    // Attach captain to request object
    req.captain = captain;
    
    next();
  } catch (error) {
    console.error("Auth Captain Error:", error);

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        message: "Invalid token",
        success: false,
      });
    }

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Token expired",
        success: false,
      });
    }

    return res.status(401).json({
      message: "Authentication failed",
      success: false,
    });
  }
};

module.exports = { authUser, authCaptain };
