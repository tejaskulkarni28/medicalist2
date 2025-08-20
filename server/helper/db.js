const path = require("path");
require("dotenv").config({
  path: path.resolve(__dirname, "../../../.env"),
});
const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.PG_HOST,
  port: process.env.PG_PORT,
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
});

pool.on("connect", () => {
  console.log("connected to db");
});

module.exports = pool;
