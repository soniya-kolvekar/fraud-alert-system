const { io } = require("socket.io-client");

const socket = io("http://localhost:3000");

socket.on("connect", () => {

  console.log("Connected to server");

  socket.emit("join_user_room", "u1");
});

socket.on("fraud_alert", (data) => {

  console.log("FRAUD ALERT RECEIVED");
  console.log(data);
});