const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

app.use(cors());
app.use(express.json());

app.use("/users", userRoutes);
app.use("/transactions", transactionRoutes(io));

io.on("connection", (socket) => {
  console.log("Client connected");

  // Join room
  socket.on("join_user_room", (user_id) => {
    socket.join(user_id);
    console.log(`User joined room: ${user_id}`);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected");
  });
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});