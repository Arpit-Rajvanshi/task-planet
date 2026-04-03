const { validationResult } = require('express-validator');
const multer = require('multer');
const Post = require('../models/Post');
const { uploadToCloudinary, deleteFromCloudinary } = require('../utils/cloudinary');

// Multer: memory storage (files go to RAM, then Cloudinary)
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB limit
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPEG, PNG, GIF, and WebP images are allowed'), false);
    }
  },
}).single('image');

/**
 * @route   GET /api/posts
 * @desc    Get paginated feed (latest first)
 * @access  Public
 * @query   page, limit, filter (all | forYou | mostLiked | mostCommented)
 */
const getPosts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const filter = req.query.filter || 'all';
    const skip = (page - 1) * limit;

    let sortOption = { createdAt: -1 }; // Default: latest

    if (filter === 'mostLiked') {
      sortOption = { likesCount: -1, createdAt: -1 };
    } else if (filter === 'mostCommented') {
      sortOption = { commentsCount: -1, createdAt: -1 };
    }

    // Use aggregation for computed sort fields
    const posts = await Post.aggregate([
      {
        $addFields: {
          likesCount: { $size: '$likes' },
          commentsCount: { $size: '$comments' },
        },
      },
      { $sort: sortOption },
      { $skip: skip },
      { $limit: limit },
    ]);

    const total = await Post.countDocuments();
    const hasMore = skip + posts.length < total;

    res.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        hasMore,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/posts
 * @desc    Create a new post (with optional image)
 * @access  Private
 */
const createPost = async (req, res, next) => {
  upload(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ message: err.message });
    }

    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ message: errors.array()[0].msg });
      }

      const { content, type } = req.body;

      // Must have content or image
      if (!content?.trim() && !req.file) {
        return res.status(400).json({ message: 'Post must have text or an image' });
      }

      let imageUrl = null;
      let imagePublicId = null;

      // Upload image to Cloudinary if provided
      if (req.file) {
        const uploaded = await uploadToCloudinary(req.file.buffer);
        imageUrl = uploaded.url;
        imagePublicId = uploaded.publicId;
      }

      const user = req.user;
      const avatarUrl = user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=2563eb&color=fff&size=128`;

      const post = await Post.create({
        userId: user._id,
        username: user.username,
        name: user.name,
        avatar: avatarUrl,
        content: content?.trim() || '',
        imageUrl,
        imagePublicId,
        type: type || 'general',
      });

      // Broadcast new post to all socket clients
      const io = req.app.get('io');
      io.emit('newPost', post);

      res.status(201).json({ message: 'Post created successfully', post });
    } catch (error) {
      next(error);
    }
  });
};

/**
 * @route   DELETE /api/posts/:id
 * @desc    Delete a post (own posts only)
 * @access  Private
 */
const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    // Delete image from Cloudinary
    if (post.imagePublicId) {
      await deleteFromCloudinary(post.imagePublicId);
    }

    await post.deleteOne();

    // Broadcast deletion
    const io = req.app.get('io');
    io.emit('deletePost', { postId: req.params.id });

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/posts/:id/like
 * @desc    Toggle like/unlike on a post
 * @access  Private
 */
const toggleLike = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const userId = req.user._id;
    const alreadyLiked = post.likes.includes(userId);

    if (alreadyLiked) {
      post.likes.pull(userId);
    } else {
      post.likes.addToSet(userId);
    }

    await post.save();

    // Broadcast like update
    const io = req.app.get('io');
    io.emit('likeUpdate', {
      postId: post._id,
      likes: post.likes,
      likesCount: post.likes.length,
    });

    res.json({
      message: alreadyLiked ? 'Post unliked' : 'Post liked',
      likes: post.likes,
      likesCount: post.likes.length,
      isLiked: !alreadyLiked,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/posts/:id/comment
 * @desc    Add a comment to a post
 * @access  Private
 */
const addComment = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const user = req.user;
    const comment = {
      userId: user._id,
      username: user.username,
      name: user.name,
      avatar: user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=2563eb&color=fff&size=128`,
      text: req.body.text.trim(),
    };

    post.comments.push(comment);
    await post.save();

    const newComment = post.comments[post.comments.length - 1];

    // Broadcast new comment
    const io = req.app.get('io');
    io.emit('newComment', {
      postId: post._id,
      comment: newComment,
      commentsCount: post.comments.length,
    });

    res.status(201).json({
      message: 'Comment added',
      comment: newComment,
      commentsCount: post.comments.length,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getPosts, createPost, deletePost, toggleLike, addComment };
