// Load environment variables from a .env file into process.env to secure secrets
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const cartRoutes =
  require('./routes/cartRoutes');
  const orderRoutes =
  require('./routes/orderRoutes');

// Import custom database connection utility
const connectDB = require('./config/db');

// Import feature-specific route handlers (Separation of Concerns)
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');

// Initialize the Express application instance
const app = express();

// Establish connection to the database layer before handling any client requests
connectDB();

// Enable Cross-Origin Resource Sharing (CORS) so your Angular frontend (e.g., localhost:4200) 
// can securely communicate with this backend API (e.g., localhost:5000)
app.use(cors());

// Built-in body-parser middleware to automatically parse incoming requests with JSON payloads
app.use(express.json()); 

// Serve static assets. Maps the URL path '/uploads' directly to the physical 'public/uploads' folder.
// This allows the Angular frontend to render product images via standard <img> src links.
app.use(
  '/uploads',
  express.static(
    path.join(__dirname, 'public/uploads') 
  )
);
app.use(
  '/api/cart',
  cartRoutes
);
app.use(
  '/api/orders',
  orderRoutes
);

// Routing Layer: Mount feature modules onto specific base API endpoints
app.use('/api/auth', authRoutes);     // Handles registration, login, and token generation
app.use('/api/products', productRoutes); // Handles e-commerce product catalog CRUD operations

// Root health-check endpoint to verify server status
app.get('/', (req, res) => {
  res.send('Backend Running');
});

// Bind and listen for incoming connections on the configured environment port
app.listen(process.env.PORT, () => {
  console.log(
    `Server running on port ${process.env.PORT}`
  );
});