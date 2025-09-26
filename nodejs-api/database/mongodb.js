const { MongoClient } = require('mongodb');
const config = require('../config');

class MongoDBDatabase {
  constructor() {
    this.client = null;
    this.db = null;
  }

  async connect() {
    try {
      // Try with authentication first, fallback to local without auth
      let uri = config.mongodb.uri;
      try {
        this.client = new MongoClient(uri);
        await this.client.connect();
      } catch (authError) {
        console.warn('MongoDB auth failed, trying local connection...');
        uri = 'mongodb://localhost:27017/real_estate_stats';
        this.client = new MongoClient(uri);
        await this.client.connect();
      }
      
      this.db = this.client.db();
      console.log('Connected to MongoDB');
      
      // Initialize collections with sample data
      await this.initializeCollections();
    } catch (error) {
      console.error('MongoDB connection error:', error);
      throw error;
    }
  }

  async disconnect() {
    if (this.client) {
      await this.client.close();
      console.log('Disconnected from MongoDB');
    }
  }

  async initializeCollections() {
    // Initialize agents collection
    const agentsCollection = this.db.collection('agents');
    const agentsData = [
      { _id: 101, name: "Alice Smith", active: true },
      { _id: 102, name: "Bob Johnson", active: false },
      { _id: 103, name: "Carol Lee", active: true }
    ];
    await agentsCollection.deleteMany({});
    await agentsCollection.insertMany(agentsData);

    // Initialize views collection
    const viewsCollection = this.db.collection('views');
    const viewsData = [
      { listingId: 1, date: "2025-09-01", views: 100 },
      { listingId: 1, date: "2025-09-10", views: 80 },
      { listingId: 2, date: "2025-09-05", views: 50 },
      { listingId: 3, date: "2025-09-08", views: 200 },
      { listingId: 4, date: "2025-09-12", views: 75 },
      { listingId: 5, date: "2025-09-15", views: 120 }
    ];
    await viewsCollection.deleteMany({});
    await viewsCollection.insertMany(viewsData);

    console.log('MongoDB collections initialized with sample data');
  }

  getCollection(name) {
    return this.db.collection(name);
  }
}

module.exports = new MongoDBDatabase();
