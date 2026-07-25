const express = require("express");
const http = require("http");

const { connectDB } = require("./config/db");
const initDatabase = require("./database/initDatabase");

const orderRoutes = require("./routes/orderRoutes");

const { initializeSocket } = require("./websocket/socket");

const startListener = require("./listener/listener");

const app = express();

const server = http.createServer(app);

const PORT = process.env.PORT || 3000;
app.use(express.static("public"));
app.use(express.json());

app.use("/orders", orderRoutes);

async function startServer() {
  await connectDB();

  await initDatabase();

  initializeSocket(server);

  await startListener();

  server.listen(PORT, () => {
    console.log(`Server Running on ${PORT}`);
  });
}

startServer();
