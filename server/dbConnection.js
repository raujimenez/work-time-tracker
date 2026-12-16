require('dotenv').config();
const config = process.env;
const mysql = require('mysql2');

// A pool reconnects automatically, unlike a single connection.
const pool = mysql.createPool({
    host: config.DB_HOST,
    port: config.DB_PORT,
    database: config.DB_NAME,
    user: config.DB_USER,
    password: config.DB_PASSWORD,
    waitForConnections: true,
    connectionLimit: 10
});

pool.getConnection((err, connection) => {
    if (err) {
        console.error(`failed to connect to ${config.DB_HOST}: ${err.code || err.message}`);
        return;
    }
    console.log(`connection to ${config.DB_NAME} established`);
    connection.release();
});

module.exports = pool;
