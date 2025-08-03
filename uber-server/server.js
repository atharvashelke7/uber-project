const http = require("http");
const app = require("./app");
const connectDB = require("./database/database");
const { initializeSocket } = require("./socket");
const port = process.env.PORT || 8000;

const server = http.createServer(app);

initializeSocket(server);

connectDB()
  .then(() => {
    console.log("Database connection established");
    server.listen(port, () => {
      console.log("server started successfully", port);
    });
  })
  .catch(() => {
    console.log("DB not connected");
  });
