import db from '../config/db.js';

// Get all shows with movie and screen details
export const getAllShows = async (req, res) => {
  try {
    const { movie_id } = req.query;
    let query = `
      SELECT s.*, m.title as movie_title, sc.screen_name, sc.capacity
      FROM shows s
      JOIN movies m ON s.movie_id = m.id
      JOIN screens sc ON s.screen_id = sc.id
    `;
    const params = [];
    
    if (movie_id) {
      query += ' WHERE s.movie_id = ?';
      params.push(movie_id);
    }
    
    query += ' ORDER BY s.show_time';
    
    const [shows] = await db.query(query, params);
    res.json(shows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single show
export const getShowById = async (req, res) => {
  try {
    const [shows] = await db.query(
      `SELECT s.*, m.title as movie_title, sc.screen_name, sc.capacity
       FROM shows s
       JOIN movies m ON s.movie_id = m.id
       JOIN screens sc ON s.screen_id = sc.id
       WHERE s.id = ?`,
      [req.params.id]
    );
    if (shows.length === 0) {
      return res.status(404).json({ error: 'Show not found' });
    }
    res.json(shows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create show
export const createShow = async (req, res) => {
  try {
    const { movie_id, screen_id, show_time, price } = req.body;
    const [result] = await db.query(
      'INSERT INTO shows (movie_id, screen_id, show_time, price) VALUES (?, ?, ?, ?)',
      [movie_id, screen_id, show_time, price]
    );
    res.status(201).json({ id: result.insertId, message: 'Show created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update show
export const updateShow = async (req, res) => {
  try {
    const { movie_id, screen_id, show_time, price } = req.body;
    const [result] = await db.query(
      'UPDATE shows SET movie_id = ?, screen_id = ?, show_time = ?, price = ? WHERE id = ?',
      [movie_id, screen_id, show_time, price, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Show not found' });
    }
    res.json({ message: 'Show updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete show
export const deleteShow = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM shows WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Show not found' });
    }
    res.json({ message: 'Show deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
