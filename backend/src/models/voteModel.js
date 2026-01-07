const db = require('../config/database');

const Vote = {
  initTable: async () => {
    const query = `
      CREATE TABLE IF NOT EXISTS votes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        venture_id INT NOT NULL,
        voted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        
        -- Relasi ke User (Jika user dihapus, vote hilang)
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        
        -- Relasi ke Venture (Jika venture dihapus, vote hilang)
        FOREIGN KEY (venture_id) REFERENCES venture(id) ON DELETE CASCADE,
        
        -- CONSTRAINT: 1 User hanya boleh vote 1 kali
        UNIQUE KEY unique_user_vote (user_id)
      );
    `;
    try {
      await db.query(query);
      console.log("✅ Tabel 'votes' siap (Linked to Venture).");
    } catch (err) {
      console.error("❌ Gagal membuat tabel 'votes':", err);
    }
  },

  // Fungsi Create Vote baru
  create: async (userId, ventureId) => {
    const query = 'INSERT INTO votes (user_id, venture_id) VALUES (?, ?)';
    await db.query(query, [userId, ventureId]);
  },
  
  // Cek apakah user sudah pernah vote
  checkVoted: async (userId) => {
    const [rows] = await db.query('SELECT * FROM votes WHERE user_id = ?', [userId]);
    return rows.length > 0; // Return true jika sudah ada data
  },

  // Hitung Total Suara per Venture
  // (Berguna karena tabel 'venture' Anda tidak punya kolom vote_count)
  countByVenture: async (ventureId) => {
    const [rows] = await db.query('SELECT COUNT(*) as total FROM votes WHERE venture_id = ?', [ventureId]);
    return rows[0].total;
  },

  getAllDetails: async () => {
    const query = `
      SELECT 
        votes.id,
        users.fullname, 
        users.nim, 
        users.kode_kelas, 
        venture.name AS venture_name, 
        votes.voted_at
      FROM votes
      JOIN users ON votes.user_id = users.id
      JOIN venture ON votes.venture_id = venture.id
      ORDER BY votes.voted_at DESC;
    `;
    const [rows] = await db.query(query);
    return rows;
  }

};

module.exports = Vote;