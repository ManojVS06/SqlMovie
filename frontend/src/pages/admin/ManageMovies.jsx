import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { moviesAPI } from '../../utils/api';

const ManageMovies = () => {
  const [movies, setMovies] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    genre: '',
    duration: '',
    poster_url: ''
  });

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await moviesAPI.getAll();
      setMovies(response.data);
    } catch (error) {
      console.error('Error fetching movies:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await moviesAPI.update(editingId, formData);
        alert('Movie updated successfully');
      } else {
        await moviesAPI.create(formData);
        alert('Movie added successfully');
      }
      resetForm();
      fetchMovies();
    } catch (error) {
      alert('Operation failed');
    }
  };

  const handleEdit = (movie) => {
    setFormData({
      title: movie.title,
      description: movie.description,
      genre: movie.genre,
      duration: movie.duration,
      poster_url: movie.poster_url
    });
    setEditingId(movie.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      try {
        await moviesAPI.delete(id);
        alert('Movie deleted successfully');
        fetchMovies();
      } catch (error) {
        alert('Failed to delete movie');
      }
    }
  };

  const resetForm = () => {
    setFormData({ title: '', description: '', genre: '', duration: '', poster_url: '' });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Movies</h1>
        <div className="flex gap-4">
          <Link to="/admin/screens" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
            Screens
          </Link>
          <Link to="/admin/shows" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
            Shows
          </Link>
          <Link to="/admin/bookings" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
            Bookings
          </Link>
          <Link to="/admin/users" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
            Users
          </Link>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
          >
            {showForm ? 'Cancel' : 'Add Movie'}
          </button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Movie' : 'Add New Movie'}</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="px-4 py-2 border rounded"
              required
            />
            <input
              type="text"
              placeholder="Genre"
              value={formData.genre}
              onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
              className="px-4 py-2 border rounded"
              required
            />
            <input
              type="number"
              placeholder="Duration (minutes)"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              className="px-4 py-2 border rounded"
              required
            />
            <input
              type="url"
              placeholder="Poster URL"
              value={formData.poster_url}
              onChange={(e) => setFormData({ ...formData, poster_url: e.target.value })}
              className="px-4 py-2 border rounded"
            />
          </div>
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2 border rounded mt-4"
            rows="3"
          />
          <div className="flex gap-2 mt-4">
            <button type="submit" className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700">
              {editingId ? 'Update' : 'Create'}
            </button>
            <button type="button" onClick={resetForm} className="px-6 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Genre</th>
              <th className="px-4 py-3 text-left">Duration</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {movies.map((movie) => (
              <tr key={movie.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3 font-semibold">{movie.title}</td>
                <td className="px-4 py-3">{movie.genre}</td>
                <td className="px-4 py-3">{movie.duration} mins</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => handleEdit(movie)}
                    className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(movie.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageMovies;
