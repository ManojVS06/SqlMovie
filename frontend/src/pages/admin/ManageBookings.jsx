import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { bookingsAPI } from '../../utils/api';
import BookingCard from '../../components/BookingCard';

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await bookingsAPI.getAll();
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await bookingsAPI.delete(id);
        alert('Booking cancelled successfully');
        fetchBookings();
      } catch (error) {
        alert('Failed to cancel booking');
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Bookings</h1>
        <div className="flex gap-4">
          <Link to="/admin/movies" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
            Movies
          </Link>
          <Link to="/admin/screens" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
            Screens
          </Link>
          <Link to="/admin/shows" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
            Shows
          </Link>
          <Link to="/admin/users" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
            Users
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">Loading bookings...</div>
      ) : bookings.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center text-gray-600">
          No bookings found
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} onCancel={handleCancel} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageBookings;
