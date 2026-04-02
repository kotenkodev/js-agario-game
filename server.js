const express = require("express");
const app = express();

app.use(express.static("public"));

const server = app.listen(9000, () => {
  console.log("Server is running on port 3000");
});

const socketio = require("socket.io");
const io = socketio(server);

module.exports = {
  io,
  app,
};
