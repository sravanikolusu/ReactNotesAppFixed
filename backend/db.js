const mysql = require("mysql2");
require("dotenv").config();

// This file has only one job:
// connect our Node.js backend to our MySQL database.
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((error) => {
  if (error) {
    console.log("MySQL connection failed.");
    console.log(error);
    return;
  }

  console.log("Connected to MySQL.");
});

module.exports = db;
