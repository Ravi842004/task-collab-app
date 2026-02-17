const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
require("dotenv").config();
const PORT = process.env.PORT || 5000;
const connectDB = require("./config/db");

const app = express();
const server = http.createServer(app);
const cors = require("cors");
const io = new Server(server, {
  cors: { origin: "*" }
});

connectDB();
app.use(express.json());
app.use(cors({origin: process.env.CLIENT_URL,
  credentials: true
}));

app.use("/api/auth", require("./routes/authRoutes"));

require("./sockets/socket")(io);


server.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});