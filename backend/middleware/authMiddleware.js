const jwt = require('jsonwebtoken');

/**
 * Global Authentication Middleware
 * Enforces security by inspecting, sanitizing, and validating incoming JSON Web Tokens (JWT).
 */
const authMiddleware = (req, res, next) => {
  // Extract the standard HTTP Authorization header container from the incoming request
  const authHeader = req.headers.authorization;

  // Defensive Check: Fail early if the authorization header is altogether missing
  if (!authHeader) {
    return res.status(401).json({
      message: 'No token provided'
    });
  }

  try {
    // Expected incoming string format: "Bearer <token_payload>"
    // .split(' ')[1] splits on the empty space space string and extracts index 1 (the clean token)
    const token = authHeader.split(' ')[1];

    // Cryptographic validation step: Cryptographically verify the token signature 
    // against our server's internal secret key environment value.
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Context Augmentation: Store the unlocked token payload (containing user ID and role) 
    // inside the request lifecycle state container (req.user).
    // This allows down-stream route handlers or subsequent middleware to access user properties instantly.
    req.user = decoded;

    // Everything looks perfect. Execute next() to proceed to the next handler/middleware in line.
    next();

  } catch (error) {
    // Triggers if the signature verification fails, token has expired, or token parsing is malformed
    res.status(401).json({
      message: 'Invalid token'
    });
  }
};

module.exports = authMiddleware;