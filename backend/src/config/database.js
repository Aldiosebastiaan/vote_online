const mysql = require('mysql2');
require('dotenv').config();

// Buat Connection Pool (Bukan Single Connection)
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10, // Maksimal 10 koneksi sekaligus (sesuaikan spek server)
  queueLimit: 0
});

// Convert ke Promise (Supaya bisa pakai async/await yang lebih rapi)
const db = pool.promise();

// Cek koneksi saat file ini diload pertama kali
pool.getConnection((err, connection) => {
  if (err) {
    console.error('❌ Database Connection Failed:', err.code);
    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
      console.error('Database connection was closed.');
    }
    if (err.code === 'ER_CON_COUNT_ERROR') {
      console.error('Database has too many connections.');
    }
    if (err.code === 'ECONNREFUSED') {
      console.error('Database connection was refused.');
    }
  } else {
    console.log('✅ Terhubung ke Database MySQL');
    connection.release(); // Kembalikan koneksi ke pool
  }
});

module.exports = db;