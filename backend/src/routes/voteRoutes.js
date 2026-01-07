const express = require('express');
const router = express.Router();
const voteController = require('../controllers/voteController');

// POST: Untuk user memilih (Input: fullname, email, ventureId)
router.post('/', voteController.submitVote);

// GET: Untuk lihat hasil (Dashboard)
router.get('/results', voteController.getResults);
router.get('/details', voteController.getVoteDetails);

module.exports = router;