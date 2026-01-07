const User = require('../models/userModel');
const Vote = require('../models/voteModel');
const Venture = require('../models/ventureModel');

// 1. Fungsi Submit Vote
exports.submitVote = async (req, res) => {
  try {
    const { fullname, nim, kodeKelas, ventureId } = req.body;

    if (!fullname || !nim || !kodeKelas || !ventureId) {
      return res.status(400).json({ 
        message: 'Mohon lengkapi Nama, NIM, Kode Kelas, dan Pilihan Venture.' 
      });
    }

    let user = await User.findByNim(nim);
    let userId;

    if (user) {
      const hasVoted = await Vote.checkVoted(user.id);
      if (hasVoted) {
        return res.status(403).json({ 
          message: `NIM ${nim} sudah digunakan untuk memilih sebelumnya!` 
        });
      }
      userId = user.id;
    } else {
      userId = await User.create(fullname, nim, kodeKelas);
    }

    await Vote.create(userId, ventureId);

    res.status(201).json({
      status: 'success',
      message: 'Vote berhasil dikirim! Terima kasih.'
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ 
      message: 'Gagal menyimpan suara.', 
      error: err.message 
    });
  }
};

// 2. Fungsi Lihat Hasil (Dashboard Sederhana)
exports.getResults = async (req, res) => {
  try {
    const ventures = await Venture.getAll();
    const results = await Promise.all(ventures.map(async (v) => {
      const count = await Vote.countByVenture(v.id);
      return { ...v, total_votes: count };
    }));
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: 'Gagal ambil data' });
  }
};

// 3. Fungsi Admin (Detail Rekap) <--- PASTIKAN INI ADA
exports.getVoteDetails = async (req, res) => {
  try {
    const data = await Vote.getAllDetails();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Gagal mengambil data rekap' });
  }
};