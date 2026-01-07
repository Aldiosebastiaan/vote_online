require('dotenv').config();
const http = require('http');
const app = require('./src/app');
const db = require('./src/config/database');

// Import Models
const User = require('./src/models/userModel');
const Vote = require('./src/models/voteModel');
const Venture = require('./src/models/ventureModel'); // <--- 1. IMPORT INI

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

const initDatabase = async () => {
  try {
    // Inisialisasi Tabel
    await User.initTable();
    await Venture.initTable(); // Venture harus dibuat SEBELUM Vote
    
    // Vote dibuat terakhir karena butuh 'users' dan 'venture' ada duluan
    await Vote.initTable(); // <--- 2. PANGGIL INI
    
    server.listen(PORT, () => {
      console.log(`=================================`);
      console.log(`🚀 Server berjalan di PORT: ${PORT}`);
      console.log(`🌐 URL: http://localhost:${PORT}`);
      console.log(`=================================`);
    });
  } catch (err) {
    console.error('❌ Gagal inisialisasi database:', err);
  }
};

initDatabase();