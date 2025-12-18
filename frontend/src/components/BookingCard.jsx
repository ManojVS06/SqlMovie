const BookingCard = ({ booking, onCancel }) => {
  const formatTime = (datetime) => {
    const date = new Date(datetime);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-bold text-lg">{booking.movie_title}</h3>
          <p className="text-sm text-gray-600">{booking.screen_name}</p>
        </div>
        <span className="text-indigo-600 font-bold text-lg">₹{booking.total_amount}</span>
      </div>
      
      <div className="space-y-1 text-sm text-gray-700 mb-3">
        <p><span className="font-semibold">User:</span> {booking.user_name}</p>
        <p><span className="font-semibold">Seats:</span> {booking.seat_count}</p>
        <p><span className="font-semibold">Show Time:</span> {formatTime(booking.show_time)}</p>
        <p className="text-xs text-gray-500">Booked: {formatTime(booking.created_at)}</p>
      </div>
      
      {onCancel && (
        <button
          onClick={() => onCancel(booking.id)}
          className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
        >
          Cancel Booking
        </button>
      )}
    </div>
  );
};

export default BookingCard;
