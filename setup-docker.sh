#!/bin/bash

echo "🐳 Real Estate API Docker Setup Script"
echo "======================================"

# Stop any existing containers
echo "🛑 Stopping existing containers..."
docker compose down

# Start databases
echo "🚀 Starting MySQL and MongoDB containers..."
docker compose up -d mysql mongodb

# Wait for databases to be ready
echo "⏳ Waiting for databases to be ready..."
sleep 10

# Check if databases are running
echo "📊 Checking database status..."
docker compose ps

# Test MySQL connection
echo "🔍 Testing MySQL connection..."
docker exec real_estate_mysql mysql -u realestate -ppassword123 -e "SHOW DATABASES;" 2>/dev/null
if [ $? -eq 0 ]; then
    echo "✅ MySQL is ready"
else
    echo "❌ MySQL connection failed"
    exit 1
fi

# Test MongoDB connection
echo "🔍 Testing MongoDB connection..."
docker exec real_estate_mongodb mongosh --eval "db.runCommand('ping')" 2>/dev/null
if [ $? -eq 0 ]; then
    echo "✅ MongoDB is ready"
else
    echo "❌ MongoDB connection failed"
    exit 1
fi

# Update Laravel .env file
echo "📝 Updating Laravel configuration..."
cd laravel-api
if [ ! -f .env ]; then
    cp .env.example .env
fi

# Update database configuration in .env
sed -i '' 's/DB_CONNECTION=sqlite/DB_CONNECTION=mysql/' .env
sed -i '' 's/DB_HOST=127.0.0.1/DB_HOST=127.0.0.1/' .env
sed -i '' 's/DB_PORT=3306/DB_PORT=3306/' .env
sed -i '' 's|DB_DATABASE=database/database.sqlite|DB_DATABASE=real_estate_db|' .env
sed -i '' 's/DB_USERNAME=/DB_USERNAME=realestate/' .env
sed -i '' 's/DB_PASSWORD=/DB_PASSWORD=password123/' .env

cd ..

echo ""
echo "🎉 Docker setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Start Node.js API: cd nodejs-api && npm start"
echo "2. Start Laravel API: cd laravel-api && php artisan serve"
echo ""
echo "🔗 API Endpoints:"
echo "Node.js API: http://localhost:3000"
echo "Laravel API: http://localhost:8000"
echo ""
echo "🧪 Test APIs:"
echo "curl http://localhost:3000/health"
echo "curl http://localhost:8000/api/laravel/listings"
