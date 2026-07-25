require("dotenv").config();

const { Client } = require("pg");

const client = new Client({
  connectionString: process.env.DATABASE_URL,

  ssl: {
    rejectUnauthorized: false,
  },
});

async function connectDB() {
  try {
    await client.connect();

    console.log("Database Connected");
  } catch (err) {
    console.log(err);
  }
}

module.exports = {
  client,

  connectDB,
};
