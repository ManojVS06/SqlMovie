import { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { bookingsAPI } from '../utils/api';

const BookTicket = () => {
  const { showId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { show, movie } = location.state || {};

  const [seatCount, setSeatCount] = useState(1);

  if (!show || !movie) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p>Invalid booking request. Please select a show first.</p>
      </div>
    );
  }

  const totalAmount = seatCount * show.price;

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Navigate to payment page instead of creating booking directly
    navigate('/payment', {
      state: {
        bookingData: {
          show_id: parseInt(showId),
          user_id: user.id,
          seats_booked: seatCount,
        },
        movie: movie,
        show: show
      }
    });
  };

  const formatTime = (datetime) => {
    const date = new Date(datetime);
    return date.toLocaleString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">Book Your Tickets</h1>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4">{movie.title}</h2>
        <div className="space-y-2 text-gray-700">
          <p><span className="font-semibold">Screen:</span> {show.screen_name}</p>
          <p><span className="font-semibold">Show Time:</span> {formatTime(show.show_time)}</p>
          <p><span className="font-semibold">Price per seat:</span> ₹{show.price}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 space-y-6">
        <div>
          <label className="block text-sm font-semibold mb-2">Booked By</label>
          <input
            type="text"
            value={user?.name}
            disabled
            className="w-full px-4 py-2 border rounded-lg bg-gray-50 text-gray-700"
          />
          <p className="text-xs text-gray-500 mt-1">Logged in as {user?.email}</p>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Number of Seats</label>
          <input
            type="number"
            min="1"
            max="10"
            value={seatCount}
            onChange={(e) => setSeatCount(parseInt(e.target.value) || 1)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            required
          />
        </div>

        <div className="bg-indigo-50 p-4 rounded-lg">
          <div className="flex justify-between items-center text-lg">
            <span className="font-semibold">Total Amount:</span>
            <span className="text-2xl font-bold text-indigo-600">₹{totalAmount}</span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition font-semibold"
        >
          Proceed to Payment
        </button>
      </form>
    </div>
  );
};

export default BookTicket;
