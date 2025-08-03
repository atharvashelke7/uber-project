const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const captainSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, "First name is required"],
      minLength: [3, "First Name must be at least 3 characters long"],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, "Last name is required"],
      minLength: [3, "Last Name must be at least 3 characters long"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email address",
      ],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      select: false,
      minLength: [8, "Password must be at least 8 characters long"],
    },
    socketId: String,
    status: {
      type: String,
      enum: {
        values: ["active", "inactive"],
        message: "Status must be either 'active' or 'inactive'",
      },
      default: "inactive",
    },
    vehicle: {
      color: {
        type: String,
        required: [true, "Vehicle color is required"],
        minLength: [3, "Color must be at least 3 characters long"],
        trim: true,
      },
      plate: {
        type: String,
        required: [true, "License plate is required"],
        minLength: [3, "Plate must be at least 3 characters long"],
        trim: true,
        uppercase: true, // Ensure plates are stored in uppercase
      },
      capacity: {
        type: Number,
        required: [true, "Vehicle capacity is required"],
        min: [1, "Capacity must be at least 1"],
        max: [10, "Capacity cannot exceed 10"], // Assuming a reasonable maximum
      },
      vehicleType: {
        type: String,
        required: [true, "Vehicle type is required"],
        enum: {
          values: ["car", "motorcycle", "auto"],
          message: "Vehicle type must be either 'car', 'motorcycle', or 'auto'",
        },
      },
    },
    location: {
      lat: {
        type: Number,
      },
      lng: {
        type: Number,
      },
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields automatically
  }
);

// Instance methods
captainSchema.methods.generateAuthToken = function () {
  return jwt.sign({ _id: this._id }, process.env.JWT_SECRET, {
    expiresIn: "24h",
  });
};

captainSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

// 🔧 Static method so you can call Captain.hashPassword()
captainSchema.statics.hashPassword = async function (password) {
  return await bcrypt.hash(password, 10);
};

module.exports = mongoose.model("Captain", captainSchema);
