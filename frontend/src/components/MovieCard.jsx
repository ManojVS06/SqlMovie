import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`} className="group">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <div className="aspect-[2/3] overflow-hidden bg-gray-200">
          <img
            src={movie.poster_url}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4">
          <h3 className="font-bold text-lg mb-1 line-clamp-1">{movie.title}</h3>
          <p className="text-sm text-gray-600 mb-2">{movie.genre}</p>
          <p className="text-sm text-gray-500">{movie.duration} mins</p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
