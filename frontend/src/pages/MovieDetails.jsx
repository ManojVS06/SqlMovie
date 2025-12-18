import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { moviesAPI, showsAPI } from '../utils/api';
import ShowCard from '../components/ShowCard';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovieAndShows();
  }, [id]);

  const fetchMovieAndShows = async () => {
    try {
      const [movieRes, showsRes] = await Promise.all([
        moviesAPI.getById(id),
        showsAPI.getAll(id)
      ]);
      setMovie(movieRes.data);
      setShows(showsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      alert('Failed to load movie details');
    } finally {
      setLoading(false);
    }
  };

  const handleShowSelect = (show) => {
    navigate(`/book/${show.id}`, { state: { show, movie } });
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  if (!movie) {
    return <div className="container mx-auto px-4 py-8">Movie not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        <div className="md:col-span-1">
          <img
            src={movie.poster_url}
            alt={movie.title}
            className="w-full rounded-lg shadow-lg"
          />
        </div>
        
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
          <div className="space-y-3 mb-6">
            <p className="text-lg"><span className="font-semibold">Genre:</span> {movie.genre}</p>
            <p className="text-lg"><span className="font-semibold">Duration:</span> {movie.duration} mins</p>
            <p className="text-gray-700">{movie.description}</p>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-3xl font-bold mb-6">Available Showtimes</h2>
        {shows.length === 0 ? (
          <p className="text-gray-600">No shows available for this movie</p>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {shows.map((show) => (
              <ShowCard key={show.id} show={show} onSelect={handleShowSelect} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
