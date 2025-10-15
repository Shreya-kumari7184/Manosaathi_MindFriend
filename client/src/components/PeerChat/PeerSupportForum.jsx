import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import axios from 'axios';

const socket = io('http://localhost:5000');

const PeerSupportForum = () => {
  const [category, setCategory] = useState('Stress');
  const [message, setMessage] = useState('');
  const [posts, setPosts] = useState([]);
  const [replyContent, setReplyContent] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);

  // Fetch posts when component mounts or category changes
  useEffect(() => {
    fetchPosts();
    
    // Join the category room
    socket.emit('join_category', category);
    
    // Listen for new posts
    socket.on('post_created', (newPost) => {
      if (newPost.category === category) {
        setPosts(prevPosts => [newPost, ...prevPosts]);
      }
    });
    
    // Listen for new replies
    socket.on('reply_created', (updatedPost) => {
      if (updatedPost.category === category) {
        setPosts(prevPosts => 
          prevPosts.map(post => 
            post._id === updatedPost._id ? updatedPost : post
          )
        );
      }
    });
    
    return () => {
      socket.off('post_created');
      socket.off('reply_created');
    };
  }, [category]);

  const fetchPosts = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/peer-chat?category=${category}`);
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    try {
      const newPost = {
        category,
        content: message
      };
      
      // Save to database
      const response = await axios.post('http://localhost:5000/api/peer-chat', newPost);
      
      // Emit to socket
      socket.emit('new_post', response.data);
      
      // Clear input
      setMessage('');
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  const handleReply = async (e) => {
    e.preventDefault();
    if (!replyContent.trim() || !replyingTo) return;

    try {
      // Save reply to database
      const response = await axios.post(
        `http://localhost:5000/api/peer-chat/${replyingTo}/replies`, 
        { content: replyContent }
      );
      
      // Emit to socket
      socket.emit('new_reply', {
        ...response.data,
        category
      });
      
      // Clear input and reset replying state
      setReplyContent('');
      setReplyingTo(null);
    } catch (error) {
      console.error('Error creating reply:', error);
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-2xl font-bold mb-6 text-center">Peer Support Forum</h1>
      
      {/* Category Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Select a Category:</label>
        <div className="flex flex-wrap gap-2">
          {['Stress', 'Anxiety', 'Relationship', 'Family Pressure'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm ${
                category === cat 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      
      {/* New Post Form */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h2 className="text-lg font-semibold mb-2">Share Your Thoughts</h2>
        <form onSubmit={handleSubmit}>
          <textarea
            className="w-full p-2 border rounded-lg mb-2 min-h-[100px]"
            placeholder="What's on your mind? Your identity will remain anonymous."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>
          <button 
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Post Anonymously
          </button>
        </form>
      </div>
      
      {/* Posts List */}
      <div className="space-y-4">
        {posts.length === 0 ? (
          <p className="text-center text-gray-500">No posts in this category yet. Be the first to share!</p>
        ) : (
          posts.map((post) => (
            <div key={post._id} className="bg-white p-4 rounded-lg shadow">
              <div className="mb-2 pb-2 border-b">
                <p className="font-semibold text-gray-600">Anonymous Student</p>
                <p className="mt-1">{post.content}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(post.createdAt).toLocaleString()}
                </p>
              </div>
              
              {/* Replies */}
              <div className="ml-4 space-y-2">
                {post.replies && post.replies.map((reply, index) => (
                  <div key={index} className="bg-gray-50 p-2 rounded">
                    <p className="font-semibold text-gray-600 text-sm">Anonymous Student</p>
                    <p className="text-sm mt-1">{reply.content}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(reply.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
              
              {/* Reply Form */}
              {replyingTo === post._id ? (
                <form onSubmit={handleReply} className="mt-3">
                  <textarea
                    className="w-full p-2 border rounded-lg mb-2 text-sm"
                    placeholder="Write your reply..."
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                  ></textarea>
                  <div className="flex gap-2">
                    <button 
                      type="submit"
                      className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                    >
                      Reply
                    </button>
                    <button 
                      type="button"
                      onClick={() => setReplyingTo(null)}
                      className="bg-gray-200 text-gray-700 px-3 py-1 rounded text-sm hover:bg-gray-300"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <button 
                  onClick={() => setReplyingTo(post._id)}
                  className="text-blue-600 text-sm mt-2 hover:underline"
                >
                  Reply to this post
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PeerSupportForum;