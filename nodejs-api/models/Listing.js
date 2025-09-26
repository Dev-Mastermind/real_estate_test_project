const mysqlDB = require('../database/mysql');

class Listing {
  constructor(data) {
    this.id = data.id;
    this.title = data.title;
    this.city = data.city;
    this.price = data.price;
    this.bedrooms = data.bedrooms;
    this.agentId = data.agentId;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
  }

  // Format city to capitalize first letter of each word
  static capitalizeCity(city) {
    return city.toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
  }

  // Format price to 2 decimal places
  static formatPrice(price) {
    return parseFloat(price).toFixed(2);
  }

  // Convert to API response format
  toJSON() {
    return {
      id: this.id,
      title: this.title,
      city: Listing.capitalizeCity(this.city),
      price: Listing.formatPrice(this.price),
      bedrooms: this.bedrooms,
      agentId: this.agentId,
      created_at: this.created_at,
      updated_at: this.updated_at
    };
  }

  // Create a new listing
  static async create(data) {
    const { title, city, price, bedrooms, agentId } = data;
    
    // Validate required fields
    if (!title || !city || !price || !bedrooms || !agentId) {
      throw new Error('All fields (title, city, price, bedrooms, agentId) are required');
    }

    // Validate price is a number
    if (isNaN(price) || price <= 0) {
      throw new Error('Price must be a positive number');
    }

    // Validate bedrooms is a positive integer
    if (!Number.isInteger(bedrooms) || bedrooms <= 0) {
      throw new Error('Bedrooms must be a positive integer');
    }

    const sql = `
      INSERT INTO listings (title, city, price, bedrooms, agentId) 
      VALUES (?, ?, ?, ?, ?)
    `;
    
    const result = await mysqlDB.query(sql, [
      title, 
      city.toLowerCase(), // Store city in lowercase
      price, 
      bedrooms, 
      agentId
    ]);

    return await Listing.findById(result.insertId);
  }

  // Find listing by ID
  static async findById(id) {
    const sql = 'SELECT * FROM listings WHERE id = ?';
    const rows = await mysqlDB.query(sql, [id]);
    
    if (rows.length === 0) {
      return null;
    }
    
    return new Listing(rows[0]);
  }

  // Get all listings
  static async findAll() {
    const sql = 'SELECT * FROM listings ORDER BY created_at DESC';
    const rows = await mysqlDB.query(sql);
    
    return rows.map(row => new Listing(row));
  }

  // Update listing
  static async update(id, data) {
    const { title, city, price, bedrooms, agentId } = data;
    
    // Validate price if provided
    if (price !== undefined && (isNaN(price) || price <= 0)) {
      throw new Error('Price must be a positive number');
    }

    // Validate bedrooms if provided
    if (bedrooms !== undefined && (!Number.isInteger(bedrooms) || bedrooms <= 0)) {
      throw new Error('Bedrooms must be a positive integer');
    }

    const updateFields = [];
    const values = [];

    if (title !== undefined) {
      updateFields.push('title = ?');
      values.push(title);
    }
    if (city !== undefined) {
      updateFields.push('city = ?');
      values.push(city.toLowerCase()); // Store city in lowercase
    }
    if (price !== undefined) {
      updateFields.push('price = ?');
      values.push(price);
    }
    if (bedrooms !== undefined) {
      updateFields.push('bedrooms = ?');
      values.push(bedrooms);
    }
    if (agentId !== undefined) {
      updateFields.push('agentId = ?');
      values.push(agentId);
    }

    if (updateFields.length === 0) {
      throw new Error('At least one field must be provided for update');
    }

    values.push(id);

    const sql = `UPDATE listings SET ${updateFields.join(', ')} WHERE id = ?`;
    await mysqlDB.query(sql, values);

    return await Listing.findById(id);
  }

  // Delete listing
  static async delete(id) {
    const sql = 'DELETE FROM listings WHERE id = ?';
    const result = await mysqlDB.query(sql, [id]);
    
    return result.affectedRows > 0;
  }
}

module.exports = Listing;
