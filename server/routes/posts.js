const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getPosts,
  createPost,
  deletePost,
  toggleLike,
  addComment,
} = require('../controllers/postController');
const { protect } = require('../middleware/auth');

// GET /api/posts  – Public feed
router.get('/', getPosts);

// POST /api/posts  – Create post (multipart form upload handled inside controller)
router.post(
  '/',
  protect,
  [
    body('content')
      .optional()
      .isLength({ max: 2000 })
      .withMessage('Content cannot exceed 2000 characters'),
  ],
  createPost
);

// DELETE /api/posts/:id
router.delete('/:id', protect, deletePost);

// PUT /api/posts/:id/like  – Toggle like
router.put('/:id/like', protect, toggleLike);

// POST /api/posts/:id/comment  – Add comment
router.post(
  '/:id/comment',
  protect,
  [
    body('text')
      .trim()
      .notEmpty()
      .withMessage('Comment text is required')
      .isLength({ max: 500 })
      .withMessage('Comment cannot exceed 500 characters'),
  ],
  addComment
);

module.exports = router;
