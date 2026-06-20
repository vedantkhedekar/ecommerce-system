const mongoose = require('mongoose');

// Define the blueprint/structure for the User collection in MongoDB
const userSchema = new mongoose.Schema(
  {
    // The user's full name, strictly required for profile creation
    name: {
      type: String,
      required: true
    },

    // The user's email address. It is indexed, required, and strictly unique 
    // to prevent duplicate account registration across the platform.
    email: {
      type: String,
      required: true,
      unique: true
    },

    // The user's account password. 
    // Note: This will store a secure, one-way cryptographic hash (via bcrypt), never plain text.
    password: {
      type: String,
      required: true
    },

    // Role-Based Access Control (RBAC) flag.
    // Enforces strict options using an 'enum' array to prevent unauthorized role creation.
    role: {
      type: String,
      enum: ['customer', 'manager'],
      default: 'customer' // Defaults to 'customer' to ensure secure-by-default access levels
    }
  },
  {
    // Automatically injects and manages 'createdAt' and 'updatedAt' Date fields 
    // for audit trails and tracking user registration timelines.
    timestamps: true
  }
);

// Compile the schema into a reusable Mongoose Model and export it
module.exports = mongoose.model(
  'User',
  userSchema
);