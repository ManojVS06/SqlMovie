import db from '../config/db.js';

// Get all movies
export const getAllMovies = async (req, res) => {
  try {
    const [movies] = await db.query('SELECT * FROM movies ORDER BY created_at DESC');
    res.json(movies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single movie
export const getMovieById = async (req, res) => {
  try {
    const [movies] = await db.query('SELECT * FROM movies WHERE id = ?', [req.params.id]);
    if (movies.length === 0) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    res.json(movies[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create movie
export const createMovie = async (req, res) => {
  try {
    const { title, description, genre, duration, poster_url } = req.body;
    const [result] = await db.query(
      'INSERT INTO movies (title, description, genre, duration, poster_url) VALUES (?, ?, ?, ?, ?)',
      [title, description, genre, duration, poster_url]
    );
    res.status(201).json({ id: result.insertId, message: 'Movie created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update movie
export const updateMovie = async (req, res) => {
  try {
    const { title, description, genre, duration, poster_url } = req.body;
    const [result] = await db.query(
      'UPDATE movies SET title = ?, description = ?, genre = ?, duration = ?, poster_url = ? WHERE id = ?',
      [title, description, genre, duration, poster_url, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    res.json({ message: 'Movie updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete movie
export const deleteMovie = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM movies WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    res.json({ message: 'Movie deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
