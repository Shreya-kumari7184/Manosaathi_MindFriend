// const express = require('express');
// const jwt = require('jsonwebtoken');
// const User = require('../models/User');
// const Session = require('../models/Session');
// const { protect } = require('../middleware/auth');

// const router = express.Router();

// // Generate JWT Token
// const signToken = id => {
//   return jwt.sign({ id }, process.env.JWT_SECRET, {
//     expiresIn: process.env.JWT_EXPIRES_IN
//   });
// };

// // Register new user
// router.post('/register', async (req, res) => {
//   try {
//     const { email, password, role } = req.body;
    
//     // Check if user already exists
//     const userExists = await User.findOne({ email });
//     if (userExists) {
//       return res.status(400).json({ message: 'User already exists' });
//     }
    
//     // Create user
//     const user = await User.create({
//       email,
//       password,
//       role: role || 'student' // Default to student if no role provided
//     });
    
//     // Create session with alias
//     const session = await Session.create({ userId: user._id });
    
//     if (user) {
//       res.status(201).json({
//         _id: user._id,
//         email: user.email,
//         role: user.role,
//         alias: session.alias,
//         token: signToken(user._id)
//       });
//     }
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// // Login user
// router.post('/login', async (req, res) => {
//   try {
//     const { email, password } = req.body;
    
//     // Check if user exists and password is correct
//     const user = await User.findOne({ email }).select('+password');
    
//     if (user && (await user.correctPassword(password, user.password))) {
//       // Update or create session
//       let session = await Session.findOne({ userId: user._id });
//       if (!session) {
//         session = await Session.create({ userId: user._id });
//       } else {
//         session.lastUsed = Date.now();
//         await session.save();
//       }
      
//       res.json({
//         _id: user._id,
//         email: user.email,
//         role: user.role,
//         alias: session.alias,
//         token: signToken(user._id)
//       });
//     } else {
//       res.status(401).json({ message: 'Invalid email or password' });
//     }
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// // Get current user
// router.get('/me', protect, async (req, res) => {
//   try {
//     const session = await Session.findOne({ userId: req.user._id });
//     res.json({
//       _id: req.user._id,
//       email: req.user.email,
//       role: req.user.role,
//       alias: session ? session.alias : 'User#0000'
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// module.exports = router;



// const express = require('express');
// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

// const router = express.Router();

// // Generate JWT Token with proper format
// const generateToken = (id) => {
//   return jwt.sign({ id }, process.env.JWT_SECRET, {
//     expiresIn: '30d' // Use string format like '30d', '2h', etc.
//   });
// };

// // Register new user
// router.post('/register', async (req, res) => {
//   try {
//     const { email, password, role } = req.body;
    
//     // Check if user already exists
//     const userExists = await User.findOne({ email });
//     if (userExists) {
//       return res.status(400).json({ 
//         success: false,
//         message: 'User already exists' 
//       });
//     }
    
//     // Create user
//     const user = await User.create({
//       email,
//       password,
//       role: role || 'student'
//     });
    
//     if (user) {
//       res.status(201).json({
//         success: true,
//         data: {
//           _id: user._id,
//           email: user.email,
//           role: user.role,
//           token: generateToken(user._id)
//         }
//       });
//     }
//   } catch (error) {
//     console.error('Registration error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error during registration',
//       error: process.env.NODE_ENV === 'development' ? error.message : undefined
//     });
//   }
// });

// // Login user
// router.post('/login', async (req, res) => {
//   try {
//     const { email, password } = req.body;
    
//     // Check if user exists and password is correct
//     const user = await User.findOne({ email }).select('+password');
    
//     if (user && (await user.comparePassword(password))) {
//       res.json({
//         success: true,
//         data: {
//           _id: user._id,
//           email: user.email,
//           role: user.role,
//           token: generateToken(user._id)
//         }
//       });
//     } else {
//       res.status(401).json({ 
//         success: false,
//         message: 'Invalid email or password' 
//       });
//     }
//   } catch (error) {
//     console.error('Login error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error during login' 
//     });
//   }
// });

// // Get current user
// router.get('/me', async (req, res) => {
//   try {
//     // This is just a placeholder - you'll need to implement proper auth middleware
//     res.status(501).json({ 
//       success: false,
//       message: 'Not implemented yet' 
//     });
//   } catch (error) {
//     console.error('Get me error:', error);
//     res.status(500).json({ 
//       success: false,
//       message: 'Server error' 
//     });
//   }
// });

// module.exports = router;


const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d", // e.g. 30 days
  });
};

// ✅ Register new user
router.post("/register", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // create new user (password will be hashed in pre-save hook)
    const user = await User.create({
      email,
      password,
      role: role || "student",
    });

    res.status(201).json({
      success: true,
      data: {
        _id: user._id,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({
      success: false,
      message: "Server error during registration",
    });
  }
});

// ✅ Login user
// router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // find user with password field included
//     const user = await User.findOne({ email }).select("+password");

//     if (!user) {
//       return res.status(401).json({
//         success: false,
//         message: "Invalid email or password",
//       });
//     }

//     const isMatch = await user.comparePassword(password);

//     if (!isMatch) {
//       return res.status(401).json({
//         success: false,
//         message: "Invalid email or password",
//       });
//     }

//     res.json({
//       success: true,
//       data: {
//         _id: user._id,
//         email: user.email,
//         role: user.role,
//         token: generateToken(user._id),
//       },
//     });
//   } catch (error) {
//     console.error("Login error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error during login",
//     });
//   }
// });




router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // find user with password field included
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // use comparePassword method from schema
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // success → return user info + token
    res.json({
      success: true,
      data: {
        _id: user._id,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: "Server error during login",
    });
  }
});


// ✅ Get current user (protected route example)
router.get("/me", async (req, res) => {
  try {
    res.status(501).json({
      success: false,
      message: "Not implemented yet",
    });
  } catch (error) {
    console.error("Get me error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

module.exports = router;
