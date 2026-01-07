const db = require('../config/database');

const User = {
  initTable: async () => {
    // RESET TABLE (Hapus data lama agar struktur baru bisa masuk)
   // await db.query(`DROP TABLE IF EXISTS votes`); 
    //await db.query(`DROP TABLE IF EXISTS users`);
    
    const query = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        fullname VARCHAR(100) NOT NULL,
        nim VARCHAR(20) UNIQUE NOT NULL,      -- NIM wajib unik
        kode_kelas VARCHAR(20) NOT NULL,      -- Kode Kelas (misal: TI-2A)
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
    
    try {
      await db.query(query);
      console.log("✅ Tabel 'users' (Update: NIM & Kelas) siap.");
    } catch (err) {
      console.error("❌ Gagal update tabel 'users':", err);
    }
  },

  // Cari berdasarkan NIM (bukan email lagi)
  findByNim: async (nim) => {
    const [rows] = await db.query('SELECT * FROM users WHERE nim = ?', [nim]);
    return rows[0];
  },

  // Simpan data user baru
  create: async (fullname, nim, kodeKelas) => {
    const query = 'INSERT INTO users (fullname, nim, kode_kelas) VALUES (?, ?, ?)';
    const [result] = await db.query(query, [fullname, nim, kodeKelas]);
    return result.insertId;
  }
};

module.exports = User;