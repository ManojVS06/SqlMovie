import db from '../config/db.js';

// Get all screens
export const getAllScreens = async (req, res) => {
  try {
    const [screens] = await db.query('SELECT * FROM screens ORDER BY id');
    res.json(screens);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single screen
export const getScreenById = async (req, res) => {
  try {
    const [screens] = await db.query('SELECT * FROM screens WHERE id = ?', [req.params.id]);
    if (screens.length === 0) {
      return res.status(404).json({ error: 'Screen not found' });
    }
    res.json(screens[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create screen
export const createScreen = async (req, res) => {
  try {
    const { screen_name, capacity } = req.body;
    const [result] = await db.query(
      'INSERT INTO screens (screen_name, capacity) VALUES (?, ?)',
      [screen_name, capacity]
    );
    res.status(201).json({ id: result.insertId, message: 'Screen created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update screen
export const updateScreen = async (req, res) => {
  try {
    const { screen_name, capacity } = req.body;
    const [result] = await db.query(
      'UPDATE screens SET screen_name = ?, capacity = ? WHERE id = ?',
      [screen_name, capacity, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Screen not found' });
    }
    res.json({ message: 'Screen updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete screen
export const deleteScreen = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM screens WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Screen not found' });
    }
    res.json({ message: 'Screen deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
