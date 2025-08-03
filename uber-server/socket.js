const socketIo = require("socket.io");
const userModel = require("./model/user");
const captainModel = require("./model/captain");
const mongoose = require("mongoose");

let io;

function initializeSocket(server) {
  io = socketIo(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    socket.on("join", async (data) => {
      try {
        const { userId, userType } = data;

        if (!userId || !userType) return;

        if (!mongoose.Types.ObjectId.isValid(userId)) {
          return console.warn("Invalid userId received:", userId);
        }

        if (userType === "user") {
          await userModel.findByIdAndUpdate(userId, { socketId: socket.id });
        } else if (userType === "captain") {
          await captainModel.findByIdAndUpdate(userId, { socketId: socket.id });
        }

        console.log(`${userType} ${userId} connected with socket ${socket.id}`);
      } catch (error) {
        console.error("Error during socket join:", error.message);
      }
    });

    socket.on("update-location-captain", async (data) => {
      const { userId, location } = data;

      if (!location || !location.lat || !location.lng) {
        return socket.emit("error", { message: "Invalid location" });
      }

      await captainModel.findByIdAndUpdate(userId, {
        location: {
          lat: location.lat,
          lng: location.lng,
        },
      });
    });

    socket.on("disconnect", () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });
}

function sendMessageToSocketId(socketId, messageObject) {
  console.log(
    "Sending message to socketId:",
    socketId,
    "Message:",
    messageObject
  );

  if (io) {
    io.to(socketId).emit(messageObject.event, messageObject.data);
  } else {
    console.log("Socket.io not initialized");
  }
}

module.exports = { initializeSocket, sendMessageToSocketId };
