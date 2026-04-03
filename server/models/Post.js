const mongoose = require('mongoose');

// Comment sub-schema
const CommentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    username: { type: String, required: true },
    name: { type: String, required: true },
    avatar: { type: String, default: '' },
    text: {
      type: String,
      required: [true, 'Comment text is required'],
      trim: true,
      maxlength: [500, 'Comment cannot exceed 500 characters'],
    },
  },
  { timestamps: true }
);

// Post schema
const PostSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    // Denormalized user info for faster rendering (avoids populate on list)
    username: { type: String, required: true },
    name: { type: String, required: true },
    avatar: { type: String, default: '' },

    content: {
      type: String,
      trim: true,
      maxlength: [2000, 'Post content cannot exceed 2000 characters'],
    },
    imageUrl: {
      type: String,
      default: null,
    },
    imagePublicId: {
      type: String,
      default: null,
    },
    // Array of user IDs who liked this post
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    comments: [CommentSchema],

    // Filter tags: 'general' | 'promotion'
    type: {
      type: String,
      enum: ['general', 'promotion'],
      default: 'general',
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes for feed performance
PostSchema.index({ createdAt: -1 });
PostSchema.index({ likes: -1 });

// Virtual: like count
PostSchema.virtual('likesCount').get(function () {
  return this.likes.length;
});

// Virtual: comment count
PostSchema.virtual('commentsCount').get(function () {
  return this.comments.length;
});

module.exports = mongoose.model('Post', PostSchema);
