const express = require('express');
const router = express.Router();
const { predictDisease, predictWeather, getPredictions } = require('../controllers/predictController');
const { protect } = require('../middleware/auth');

router.post('/predict-disease', protect, predictDisease);
router.post('/predict-weather', protect, predictWeather);
router.get('/predictions', protect, getPredictions);

module.exports = router;