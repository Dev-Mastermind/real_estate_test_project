const express = require('express');
const router = express.Router();
const Listing = require('../models/Listing');

// GET /listings - Get all listings
router.get('/', async (req, res) => {
  try {
    const listings = await Listing.findAll();
    res.json(listings.map(listing => listing.toJSON()));
  } catch (error) {
    res.status(500).json({
      error: true,
      message: 'Failed to fetch listings'
    });
  }
});

// GET /listings/:id - Get listing by ID
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({
        error: true,
        message: 'Invalid listing ID'
      });
    }

    const listing = await Listing.findById(id);
    
    if (!listing) {
      return res.status(404).json({
        error: true,
        message: 'Listing not found'
      });
    }

    res.json(listing.toJSON());
  } catch (error) {
    res.status(500).json({
      error: true,
      message: 'Failed to fetch listing'
    });
  }
});

// POST /listings - Create new listing
router.post('/', async (req, res) => {
  try {
    const listing = await Listing.create(req.body);
    res.status(201).json(listing.toJSON());
  } catch (error) {
    res.status(400).json({
      error: true,
      message: error.message
    });
  }
});

// PUT /listings/:id - Update listing
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({
        error: true,
        message: 'Invalid listing ID'
      });
    }

    const listing = await Listing.update(id, req.body);
    
    if (!listing) {
      return res.status(404).json({
        error: true,
        message: 'Listing not found'
      });
    }

    res.json(listing.toJSON());
  } catch (error) {
    res.status(400).json({
      error: true,
      message: error.message
    });
  }
});

// DELETE /listings/:id - Delete listing
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({
        error: true,
        message: 'Invalid listing ID'
      });
    }

    const deleted = await Listing.delete(id);
    
    if (!deleted) {
      return res.status(404).json({
        error: true,
        message: 'Listing not found'
      });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({
      error: true,
      message: 'Failed to delete listing'
    });
  }
});

module.exports = router;
