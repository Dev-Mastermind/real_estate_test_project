const mysql = require('mysql2/promise');
const config = require('../config');

class MySQLDatabase {
  constructor() {
    this.connection = null;
  }

  async connect() {
    try {
      this.connection = await mysql.createConnection(config.mysql);
      console.log('Connected to MySQL database');
    } catch (error) {
      console.error('MySQL connection error:', error);
      throw error;
    }
  }

  async disconnect() {
    if (this.connection) {
      await this.connection.end();
      console.log('Disconnected from MySQL database');
    }
  }

  async query(sql, params = []) {
    try {
      const [rows] = await this.connection.execute(sql, params);
      return rows;
    } catch (error) {
      console.error('MySQL query error:', error);
      throw error;
    }
  }
}

module.exports = new MySQLDatabase();
