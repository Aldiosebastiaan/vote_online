const db = require('../config/database');

const Venture = {
  // 1. Inisialisasi Tabel & Data Awal (Seeding)
  initTable: async () => {
    const createQuery = `
      CREATE TABLE IF NOT EXISTS venture (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL
      );
    `;
    
    try {
      // Buat tabel jika belum ada
      await db.query(createQuery);
      
      // --- LOGIKA SEEDING (Data Otomatis) ---
      // Cek apakah tabel kosong?
      const [rows] = await db.query('SELECT COUNT(*) as count FROM venture');
      const count = rows[0].count;

      // Jika kosong, masukkan daftar Venture yang benar
      if (count === 0) {
        console.log("🌱 Tabel Venture kosong. Mengisi daftar Venture...");
        
        const ventureList = [
          "The Leaf", "Dante Store", "Caterest", "Renle", "EVENTORIA", 
          "Pixelasi", "PAPERBLOX", "Padi Guard", "Dimensa", "TripMate", 
          "JSAA Creative Agency", "TaniCerdas", "Soltice Design", "Rumu", 
          "Orion Clinic", "summitEnjoyer", "BlahBlah Entertainment", 
          "Forest Dessert", "ParkIn", "GDICreative", "Gerak.id", 
          "Passion Designer", "LAMI Coffee", "FYPER", "Sayur and Co", 
          "erika's archived", "Lucky Seven", "Meetozy", "Jobind", 
          "Sirkula", "AgriHub", "QMeal", "Revoca Technologies", 
          "Keuku Catatan Keuangan", "Coffee Josss", "Go sembako", 
          "KampusConnect", "Ecobrick.ID", "Digital Goods", "GO-SMILE", 
          "GOsamtik", "Newt Shoes and Clean", "PhotoYugs", "Aptitude.id", 
          "RabitFarm"
        ];

        // Masukkan data satu per satu
        for (const name of ventureList) {
          await db.query('INSERT INTO venture (name) VALUES (?)', [name]);
        }
        console.log(`✅ Berhasil mengisi ${ventureList.length} Venture ke database.`);
      } else {
        console.log("✅ Tabel 'venture' siap (Data sudah ada).");
      }

    } catch (err) {
      console.error("❌ Gagal inisialisasi tabel 'venture':", err);
    }
  },

  getAll: async () => {
    const [rows] = await db.query('SELECT * FROM venture ORDER BY name ASC'); // Diurutkan Abjad agar rapi di dropdown
    return rows;
  },

  create: async (name) => {
    const query = 'INSERT INTO venture (name) VALUES (?)';
    const [result] = await db.query(query, [name]);
    return result.insertId;
  }
};

module.exports = Venture;