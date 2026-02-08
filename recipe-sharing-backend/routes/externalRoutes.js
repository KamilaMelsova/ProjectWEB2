const express = require('express');
const router = express.Router();
const { searchExternalRecipes, getRandomRecipe } = require('../controllers/externalController');
const { protect } = require('../middleware/authMiddleware');

router.get('/search', protect, searchExternalRecipes);

router.get('/random', protect, getRandomRecipe);

module.exports = router;
