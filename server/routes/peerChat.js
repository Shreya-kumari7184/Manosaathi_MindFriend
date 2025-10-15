const express = require('express');
const router = express.Router();
const PeerChat = require('../models/PeerChat');

// Get all posts (optionally filtered by category)
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    const posts = await PeerChat.find(filter).sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create a new post
router.post('/', async (req, res) => {
  try {
    const { category, content } = req.body;
    
    if (!category || !content) {
      return res.status(400).json({ message: 'Category and content are required' });
    }
    
    const newPost = new PeerChat({
      category,
      content
    });
    
    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add a reply to a post
router.post('/:postId/replies', async (req, res) => {
  try {
    const { content } = req.body;
    const { postId } = req.params;
    
    if (!content) {
      return res.status(400).json({ message: 'Reply content is required' });
    }
    
    const post = await PeerChat.findById(postId);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    post.replies.push({ content });
    await post.save();
    
    res.status(201).json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get a specific post with its replies
router.get('/:postId', async (req, res) => {
  try {
    const post = await PeerChat.findById(req.params.postId);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;