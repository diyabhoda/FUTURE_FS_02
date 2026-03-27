// db.js
const mysql = require('mysql2'); // Make sure mysql2 is installed
require('dotenv').config(); // Optional: for environment variables

const pool = mysql.createPool({
  host: 'localhost',          // MySQL host
  user: 'root',               // MySQL username
  password: 'password',  // MySQL password
  database: 'bhoda_crm',      // Database name
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

pool.getConnection((err, connection) => {
  if (err) {
    console.error('MySQL connection failed:', err);
  } else {
    console.log('Connected to MySQL database!');
    connection.release();
  }
});

module.exports = pool.promise(); // Use promise-based queries for async/await