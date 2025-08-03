const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRouter = require("./routes/auth");
const userRouter = require("./routes/user");
const captainRouter = require("./routes/captain");
const mapsRouter = require("./routes/maps");
const rideRouter = require("./routes/ride");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/auth", authRouter);
app.use("/user", userRouter);
app.use("/captain", captainRouter);
app.use("/map", mapsRouter);
app.use("/rides", rideRouter);

module.exports = app;
