const express = require('express');
const router = express.Router();
const {
  createRecipe,
  getRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe
} = require('../controllers/recipeController');
const { protect } = require('../middleware/authMiddleware');
const { validateRecipe } = require('../middleware/validation');

router.post('/', protect, validateRecipe, createRecipe);

router.get('/', protect, getRecipes);

router.get('/:id', protect, getRecipeById);

router.put('/:id', protect, validateRecipe, updateRecipe);

router.delete('/:id', protect, deleteRecipe);

module.exports = router;
