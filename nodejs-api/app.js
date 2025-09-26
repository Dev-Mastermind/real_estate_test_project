const express = require('express');
const cors = require('cors');
const mysqlDB = require('./database/mysql');
const mongoDB = require('./database/mongodb');
const listingsRoutes = require('./routes/listings');
const statsRoutes = require('./routes/stats');
const config = require('./config');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/listings', listingsRoutes);
app.use('/stats', statsRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Real Estate API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: true,
    message: 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: true,
    message: 'Route not found'
  });
});

// Initialize databases and start server
async function startServer() {
  try {
    // Connect to MySQL
    await mysqlDB.connect();
    
    // Connect to MongoDB
    await mongoDB.connect();
    
    // Start the server
    app.listen(config.port, () => {
      console.log(`Real Estate API server running on port ${config.port}`);
      console.log(`Health check: http://localhost:${config.port}/health`);
      console.log(`Listings API: http://localhost:${config.port}/listings`);
      console.log(`Stats API: http://localhost:${config.port}/stats/active-agents`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\nShutting down server...');
  await mysqlDB.disconnect();
  await mongoDB.disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\nShutting down server...');
  await mysqlDB.disconnect();
  await mongoDB.disconnect();
  process.exit(0);
});

startServer();

module.exports = app;
