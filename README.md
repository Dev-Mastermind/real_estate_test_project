# Real Estate Listings API

A comprehensive Real Estate Listings API built with Node.js, MySQL, MongoDB, and Laravel, designed to evaluate coding style, communication skills, and attention to detail.

## 🏗️ Tech Stack

- **Node.js (80%)** - Main API implementation with Express.js
- **MySQL** - Relational storage for listings data
- **MongoDB** - Aggregation/statistics for agent analytics
- **Laravel (PHP)** - Legacy task implementation
- **Docker** - Containerized database setup

## 📁 Project Structure

```
real_estate_test_project/
├── nodejs-api/                 # Main Node.js API (80% of project)
│   ├── app.js                 # Main application entry point
│   ├── config.js              # Database configuration
│   ├── database/
│   │   ├── mysql.js           # MySQL connection handler
│   │   ├── mongodb.js         # MongoDB connection handler
│   │   └── schema.sql         # Database schema & sample data
│   ├── models/
│   │   └── Listing.js         # Listing model with validation
│   ├── routes/
│   │   ├── listings.js        # CRUD endpoints
│   │   └── stats.js           # Statistics endpoints
│   └── package.json
├── laravel-api/               # Laravel mini-task (20% of project)
│   ├── app/Http/Controllers/
│   │   └── ListingController.php
│   ├── routes/api.php
│   ├── config/database.php
│   └── composer.json
├── docker-compose.yml         # Docker database setup
├── setup-docker.sh           # Docker setup script
├── README.md                  # Project documentation
└── Real_Estate_API.postman_collection.json  # API testing collection
```

## 🚀 Setup Instructions

### Prerequisites

- **Docker** (recommended) or local MySQL/MongoDB
- **Node.js** (v14 or higher)
- **PHP** (v8.1 or higher)
- **Composer**

### Option 1: Docker Setup (Recommended)

```bash
# 1. Clone and navigate to project
git clone <repository-url>
cd real_estate_test_project

# 2. Start Docker databases
docker compose up -d mysql mongodb

# 3. Install Node.js dependencies
cd nodejs-api
npm install

# 4. Install Laravel dependencies
cd ../laravel-api
composer install

# 5. Start Node.js API
cd ../nodejs-api
node app.js

# 6. Start Laravel API (in new terminal)
cd ../laravel-api
php artisan serve
```

### Option 2: Local Database Setup

```bash
# 1. Start local services
brew services start mysql
brew services start mongodb-community

# 2. Create MySQL database
mysql -u root -p
CREATE DATABASE real_estate_db;
USE real_estate_db;
SOURCE nodejs-api/database/schema.sql;

# 3. Follow steps 3-6 from Docker setup
```

## 📋 API Endpoints

### Node.js API (Port 3000)

#### Health Check
- **GET** `/health` - API health status

#### Listings CRUD Operations
- **GET** `/listings` - Get all listings
- **GET** `/listings/:id` - Get listing by ID
- **POST** `/listings` - Create new listing
- **PUT** `/listings/:id` - Update listing
- **DELETE** `/listings/:id` - Delete listing

#### Statistics
- **GET** `/stats/active-agents` - Get active agents statistics

### Laravel API (Port 8000)

- **GET** `/api/laravel/listings` - Get all listings with source field

## 🎯 Requirements Compliance

### ✅ Part 1 - Node.js + MySQL CRUD API
- **REST API** for listings with full CRUD operations
- **Price formatting** to 2 decimal places (e.g., "250000.00")
- **City formatting** - stored lowercase in DB, returned capitalized
- **Consistent error format** - `{"error": true, "message": "..."}`
- **Input validation** for all fields
- **Database integration** with MySQL

### ✅ Part 2 - MongoDB Aggregation
- **GET /stats/active-agents** endpoint implemented
- **Active agents only** (Alice Smith, Carol Lee)
- **Total listings** per agent (only listings > $300,000)
- **Total views** across agent's listings
- **Includes agents** with 0 listings or 0 views
- **Sorted by totalViews** descending

### ✅ Part 3 - Laravel Mini-Task
- **GET /laravel/listings** route created
- **Fetches from MySQL** database
- **Includes "source": "laravel"** field in response
- **Proper error handling**

## 🧪 Testing the APIs

### Quick Test Commands

```bash
# Test Node.js API
curl http://localhost:3000/health
curl http://localhost:3000/listings
curl http://localhost:3000/stats/active-agents

# Test Laravel API
curl http://localhost:8000/api/laravel/listings

# Create a new listing
curl -X POST http://localhost:3000/listings \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Property","city":"Boston","price":350000,"bedrooms":3,"agentId":101}'
```

### Sample Responses

**Node.js Listings Response:**
```json
[
  {
    "id": 1,
    "title": "Modern Apartment",
    "city": "New York",
    "price": "250000.00",
    "bedrooms": 2,
    "agentId": 101,
    "created_at": "2025-09-26T09:07:05.000Z",
    "updated_at": "2025-09-26T09:07:05.000Z"
  }
]
```

**Laravel Listings Response:**
```json
[
  {
    "id": 1,
    "title": "Modern Apartment",
    "city": "New York",
    "price": "250,000.00",
    "bedrooms": 2,
    "agentId": 101,
    "created_at": "2025-09-26 14:07:05",
    "updated_at": "2025-09-26 14:07:05",
    "source": "laravel"
  }
]
```

**Active Agents Stats Response:**
```json
[
  {
    "agent": "Carol Lee",
    "listings": 1,
    "totalViews": 200
  },
  {
    "agent": "Alice Smith",
    "listings": 1,
    "totalViews": 75
  }
]
```

## 🏛️ Database Schema

### MySQL (listings table)
```sql
CREATE TABLE listings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  price DECIMAL(15,2) NOT NULL,
  bedrooms INT NOT NULL,
  agentId INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### MongoDB Collections
- **agents**: Agent information with active status
- **views**: Listing view statistics with date tracking

## 🔧 Technical Decisions & Choices

### Architecture Decisions

1. **Docker for Databases**: Chose Docker containers for MySQL and MongoDB to ensure consistent development environment and easy setup.

2. **Port Configuration**: Used port 3307 for MySQL to avoid conflicts with local MySQL installations.

3. **Database Separation**: 
   - MySQL for transactional listing data (CRUD operations)
   - MongoDB for analytical data (agent stats, views)

4. **Error Handling**: Implemented consistent JSON error format across all endpoints for better API usability.

5. **Data Formatting**: 
   - Prices formatted to 2 decimal places for consistency
   - Cities stored lowercase but returned capitalized for better UX

### Code Organization

1. **Modular Structure**: Separated concerns into models, routes, and database connections
2. **Configuration Management**: Centralized database configuration in `config.js`
3. **Validation**: Implemented comprehensive input validation in the Listing model
4. **Error Middleware**: Centralized error handling with Express middleware

### Laravel Integration

1. **Database Connection**: Configured Laravel to use the same MySQL database as Node.js
2. **API Routes**: Used Laravel's API routes for clean endpoint structure
3. **Response Format**: Added "source" field to distinguish Laravel responses

## 🚀 What I Would Improve (Given More Time)

### 1. **Authentication & Authorization**
- Implement JWT-based authentication
- Add role-based access control (admin, agent, user)
- Secure API endpoints with middleware

### 2. **Advanced Features**
- **Search & Filtering**: Add search by location, price range, bedrooms
- **Pagination**: Implement pagination for large datasets
- **Sorting**: Add multiple sorting options (price, date, location)
- **Image Upload**: Add property image management
- **Geolocation**: Integrate maps and location services

### 3. **Performance Optimizations**
- **Database Indexing**: Add proper indexes for frequently queried fields
- **Caching**: Implement Redis caching for frequently accessed data
- **Connection Pooling**: Optimize database connections
- **API Rate Limiting**: Add rate limiting to prevent abuse

### 4. **Testing & Quality**
- **Unit Tests**: Add comprehensive test suite for all endpoints
- **Integration Tests**: Test database interactions
- **API Documentation**: Generate OpenAPI/Swagger documentation
- **Code Coverage**: Achieve high test coverage

### 5. **DevOps & Deployment**
- **CI/CD Pipeline**: Set up automated testing and deployment
- **Environment Management**: Proper dev/staging/production configs
- **Monitoring**: Add logging, metrics, and health checks
- **Docker Compose**: Complete containerization of all services

### 6. **Data Management**
- **Data Migration**: Add proper database migration system
- **Seeders**: Automated data seeding for different environments
- **Backup Strategy**: Implement database backup and recovery
- **Data Validation**: Enhanced server-side validation

### 7. **API Enhancements**
- **GraphQL**: Consider GraphQL for more flexible data fetching
- **WebSocket**: Real-time updates for listing changes
- **File Upload**: Support for property documents and images
- **Bulk Operations**: Batch create/update/delete operations

### 8. **Security Improvements**
- **Input Sanitization**: Enhanced protection against SQL injection
- **CORS Configuration**: Proper cross-origin resource sharing
- **HTTPS**: SSL/TLS encryption for production
- **API Versioning**: Version management for API evolution

## 📊 Sample Data

The system includes realistic sample data:

### Listings (MySQL)
- Modern Apartment (New York) - $250,000
- Cozy Suburban Home (Chicago) - $320,000
- Luxury Condo (New York) - $450,000
- Family House (Los Angeles) - $380,000
- Downtown Loft (Chicago) - $280,000

### Agents (MongoDB)
- Alice Smith (Active)
- Bob Johnson (Inactive)
- Carol Lee (Active)

### Views (MongoDB)
- Various view counts for different listings with date tracking

## 🐳 Docker Benefits

- **Consistent Environment**: Same setup across all machines
- **Easy Setup**: No local MySQL/MongoDB installation needed
- **Isolated**: Doesn't interfere with local services
- **Persistent Data**: Data survives container restarts
- **Production Ready**: Same containers can be used in production

## 📝 Error Handling

All APIs implement consistent error handling with the format:
```json
{
  "error": true,
  "message": "Error description"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error