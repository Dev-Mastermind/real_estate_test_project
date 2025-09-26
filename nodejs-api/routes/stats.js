const express = require('express');
const router = express.Router();
const mongoDB = require('../database/mongodb');
const mysqlDB = require('../database/mysql');

// GET /stats/active-agents - Get active agents statistics
router.get('/active-agents', async (req, res) => {
  try {
    const agentsCollection = mongoDB.getCollection('agents');
    const viewsCollection = mongoDB.getCollection('views');
    
    // Get all active agents
    const activeAgents = await agentsCollection.find({ active: true }).toArray();
    
    // Get all listings from MySQL (only those above 300,000)
    const listings = await mysqlDB.query(
      'SELECT id, agentId FROM listings WHERE price > 300000'
    );
    
    // Create a map of agentId to listing count
    const agentListingCounts = {};
    listings.forEach(listing => {
      agentListingCounts[listing.agentId] = (agentListingCounts[listing.agentId] || 0) + 1;
    });
    
    // Get views for each listing above 300,000
    const listingIds = listings.map(l => l.id);
    const views = await viewsCollection.find({ 
      listingId: { $in: listingIds } 
    }).toArray();
    
    // Create a map of agentId to total views
    const agentViewsMap = {};
    views.forEach(view => {
      const listing = listings.find(l => l.id === view.listingId);
      if (listing) {
        agentViewsMap[listing.agentId] = (agentViewsMap[listing.agentId] || 0) + view.views;
      }
    });
    
    // Build the response
    const result = activeAgents.map(agent => ({
      agent: agent.name,
      listings: agentListingCounts[agent._id] || 0,
      totalViews: agentViewsMap[agent._id] || 0
    }));
    
    // Sort by totalViews descending
    result.sort((a, b) => b.totalViews - a.totalViews);
    
    res.json(result);
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({
      error: true,
      message: 'Failed to fetch active agents statistics'
    });
  }
});

module.exports = router;
