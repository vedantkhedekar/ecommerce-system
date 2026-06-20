// Import dependencies required for authentication, hashing, and token handling
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// @desc    Register a new user account (Customer or Manager)
// @route   POST /api/auth/register
exports.register = async (req, res) => {
  try {
    // Destructure payload items from the body request
    const { name, email, password, role } = req.body;

    // Defensive check: Query database to see if this email address is already registered
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: 'User already exists'
      });
    }

    // Cryptographic security step: Hash the raw password before saving to disk.
    // 10 represents the salt rounds, determining how computationally heavy the hashing algorithm is.
    const hashedPassword = await bcrypt.hash(password, 10);

    // Commit the new user document to the collection
    const user = await User.create({
      name,
      email,
      password: hashedPassword, // Store the secure hash rather than plain text
      role
    });

    // Send back the created user document with a 201 Created status
    res.status(201).json(user);

  } catch (error) {
    // Gracefully handle internal script execution failures
    res.status(500).json(error);
  }
};

// @desc    Authenticate user and return access token
// @route   POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Search for the user record matching the given email
    const user = await User.findOne({ email });
     console.log('====================');
    console.log('Login Email:', email);
    console.log('User Found:', user);
    console.log('====================');
    if (!user) {
      // Vague security message: Don't explicitly reveal whether the email or password was wrong
      return res.status(400).json({
        message: 'Invalid credentials'
      });
    }

    // Verify incoming raw password string against the encrypted string stored in MongoDB
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: 'Invalid credentials'
      });
    }

    // State Authentication: Sign a stateless JSON Web Token (JWT)
    // Payload includes user profile metadata required by frontend navigation guards
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET, // Application-level signature signature secret key
      {
        expiresIn: '7d' // Sets token expiration timeframe to 7 calendar days
      }
    );

    // Return the signed digital identity pass and explicit role text to the client
    res.json({
      token,
      role: user.role
    });

  } catch (error) {
    res.status(500).json(error);
  }
};