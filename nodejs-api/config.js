module.exports = {
  mysql: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3307,
    user: process.env.DB_USER || 'realestate',
    password: process.env.DB_PASSWORD || 'password123',
    database: process.env.DB_NAME || 'real_estate_db'
  },
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://admin:password123@localhost:27017/real_estate_stats?authSource=admin'
  },
  port: process.env.PORT || 3000
};
