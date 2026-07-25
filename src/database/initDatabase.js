const fs = require("fs");

const path = require("path");

const { client } = require("../config/db");

async function initDatabase() {
  try {
    const schema = fs.readFileSync(
      path.join(__dirname, "../../sql/schema.sql"),
      "utf8",
    );

    const trigger = fs.readFileSync(
      path.join(__dirname, "../../sql/trigger.sql"),
      "utf8",
    );

    await client.query(schema);
    console.log("Schema Created");

    await client.query(trigger);
    console.log("Trigger Created");
  } catch (err) {
    console.log(err);
  }
}

module.exports = initDatabase;
