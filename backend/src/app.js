const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

// --- 1. IMPORT ROUTES (Pastikan baris ini ada) ---
const voteRoutes = require('./routes/voteRoutes'); 
const ventureRoutes = require('./routes/ventureRoutes'); // <--- TAMBAHKAN INI

const app = express();

app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({ message: 'API Vote Online Ready' });
});

// --- 2. PASANG ROUTES (Pastikan baris ini TIDAK ada tanda // di depannya) ---
app.use('/api/votes', voteRoutes);
app.use('/api/ventures', ventureRoutes); // <--- HAPUS TANDA // AGAR AKTIF

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error' });
});

module.exports = app;