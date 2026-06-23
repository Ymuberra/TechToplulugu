const pool = require('../model/db');
const crypto = require('crypto');

exports.getAll = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM achievements ORDER BY year DESC');
    connection.release();
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { year, title, description } = req.body;
    const id = crypto.randomUUID();
    const connection = await pool.getConnection();
    await connection.query(
      'INSERT INTO achievements (id, year, title, description) VALUES (?, ?, ?, ?)',
      [id, year, title, description]
    );
    connection.release();
    res.json({ success: true, id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    await connection.query('DELETE FROM achievements WHERE id = ?', [id]);
    connection.release();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { year, title, description } = req.body;
    const connection = await pool.getConnection();
    await connection.query(
      'UPDATE achievements SET year = ?, title = ?, description = ? WHERE id = ?',
      [year, title, description, id]
    );
    connection.release();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
