const express = require('express');
const router = express.Router();
const { getUserProfile, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

// GET /api/users/:id  – Get user profile
router.get('/:id', protect, getUserProfile);

// PUT /api/users/profile  – Update current user's profile
router.put('/profile', protect, updateProfile);

module.exports = router;
