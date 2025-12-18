import db from '../config/db.js';

// Get all bookings with show details
export const getAllBookings = async (req, res) => {
  try {
    const [bookings] = await db.query(
      `SELECT b.*, s.show_time, s.price, m.title as movie_title, sc.screen_name, u.name as user_name, u.email as user_email
       FROM bookings b
       JOIN shows s ON b.show_id = s.id
       JOIN movies m ON s.movie_id = m.id
       JOIN screens sc ON s.screen_id = sc.id
       LEFT JOIN users u ON b.user_id = u.id
       ORDER BY b.created_at DESC`
    );
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single booking
export const getBookingById = async (req, res) => {
  try {
    const [bookings] = await db.query(
      `SELECT b.*, s.show_time, s.price, m.title as movie_title, sc.screen_name, u.name as user_name, u.email as user_email
       FROM bookings b
       JOIN shows s ON b.show_id = s.id
       JOIN movies m ON s.movie_id = m.id
       JOIN screens sc ON s.screen_id = sc.id
       LEFT JOIN users u ON b.user_id = u.id
       WHERE b.id = ?`,
      [req.params.id]
    );
    if (bookings.length === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json(bookings[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create booking
export const createBooking = async (req, res) => {
  try {
    const { show_id, user_id, seats_booked } = req.body;
    
    // Get show price
    const [shows] = await db.query('SELECT price FROM shows WHERE id = ?', [show_id]);
    if (shows.length === 0) {
      return res.status(404).json({ error: 'Show not found' });
    }
    
    const total_amount = shows[0].price * seats_booked;
    
    const [result] = await db.query(
      'INSERT INTO bookings (show_id, user_id, seats_booked, total_amount) VALUES (?, ?, ?, ?)',
      [show_id, user_id, seats_booked, total_amount]
    );
    
    // Get the created booking with details
    const [bookings] = await db.query(
      `SELECT b.*, s.show_time, s.price, m.title as movie_title, sc.screen_name
       FROM bookings b
       JOIN shows s ON b.show_id = s.id
       JOIN movies m ON s.movie_id = m.id
       JOIN screens sc ON s.screen_id = sc.id
       WHERE b.id = ?`,
      [result.insertId]
    );
    
    res.status(201).json(bookings[0]);
  } catch (error) {
    console.error('Booking creation error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Delete booking
export const deleteBooking = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM bookings WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
