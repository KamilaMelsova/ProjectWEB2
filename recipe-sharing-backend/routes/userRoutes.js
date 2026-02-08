const express = require('express');
const router = express.Router();
const { getProfile, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { validateUpdateProfile } = require('../middleware/validation');

router.get('/profile', protect, getProfile);

router.put('/profile', protect, validateUpdateProfile, updateProfile);

module.exports = router;
