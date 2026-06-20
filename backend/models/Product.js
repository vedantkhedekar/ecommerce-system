const mongoose = require('mongoose');

// Define the blueprint/structure for the Product collection in MongoDB
const productSchema = new mongoose.Schema(
  {
    // The consumer-facing title of the product, strictly required
    name: {
      type: String,
      required: true
    },

    // A detailed breakdown of the product's features or specs
    description: {
      type: String
    },

    // Numeric price field, strictly required for calculating cart totals
    price: {
      type: Number,
      required: true
    },

    // Product classification filter. 
    // Uses an 'enum' array constraint to maintain strict data integrity for catalog navigation.
    category: {
      type: String,
      required: true,
      enum: [
        'Lifestyle',
        'Sports',
        'Kids',
        'Electronics',
        'Fashion'
      ]
    },

    // Stores the string file-path/URL pointing to the uploaded asset on disk (e.g., "/uploads/17164938.png").
    // Keeps the database fast and performant by avoiding heavy raw binary data storage.
    image: {
      type: String
    }
  },
  {
    // Automatically appends 'createdAt' and 'updatedAt' timestamps. 
    // Useful for displaying "New Arrivals" or tracking catalog modification dates.
    timestamps: true
  }
);

// Compile the schema into a reusable Mongoose Model and export it
module.exports = mongoose.model(
  'Product',
  productSchema
);