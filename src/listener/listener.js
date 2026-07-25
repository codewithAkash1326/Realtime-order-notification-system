const { client } = require("../config/db");

const { getIO } = require("../websocket/socket");

async function startListener() {
  await client.query("LISTEN order_changes");

  console.log("Listening to PostgreSQL notifications...");

  client.on("notification", (msg) => {
    console.log("Notification Received");

    console.log(msg.payload);

    const io = getIO();

    io.emit(
      "orderUpdated",

      JSON.parse(msg.payload),
    );
  });
}

module.exports = startListener;
