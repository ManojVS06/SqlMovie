const ShowCard = ({ show, onSelect }) => {
  const formatTime = (datetime) => {
    const date = new Date(datetime);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="border rounded-lg p-4 hover:border-indigo-500 hover:shadow-md transition-all cursor-pointer"
         onClick={() => onSelect(show)}>
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-lg">{formatTime(show.show_time)}</span>
        <span className="text-indigo-600 font-bold">₹{show.price}</span>
      </div>
      <div className="text-sm text-gray-600">
        <p>{show.screen_name}</p>
        <p className="text-xs text-gray-500">Capacity: {show.capacity} seats</p>
      </div>
    </div>
  );
};

export default ShowCard;
