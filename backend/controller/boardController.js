const pool = require('../model/db');
const crypto = require('crypto');

exports.getAll = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM board_members ORDER BY order_index ASC');
    connection.release();
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { name, role, linkedin, twitter, order_index } = req.body;
    let image = '';
    if (req.file) {
      image = `/uploads/gallery/${req.file.filename}`;
    }
    
    const id = crypto.randomUUID();
    const connection = await pool.getConnection();
    await connection.query(
      'INSERT INTO board_members (id, name, role, image, linkedin, twitter, order_index) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [id, name, role, image, linkedin || '', twitter || '', order_index || 0]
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
    await connection.query('DELETE FROM board_members WHERE id = ?', [id]);
    connection.release();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, role, linkedin, twitter } = req.body;
    const connection = await pool.getConnection();
    
    let query = 'UPDATE board_members SET name = ?, role = ?, linkedin = ?, twitter = ?';
    let params = [name, role, linkedin, twitter];
    
    if (req.file) {
      const image = `/uploads/gallery/${req.file.filename}`;
      query += ', image = ?';
      params.push(image);
    }
    
    query += ' WHERE id = ?';
    params.push(id);
    
    await connection.query(query, params);
    connection.release();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
