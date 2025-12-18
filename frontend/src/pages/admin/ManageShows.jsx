import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { showsAPI, moviesAPI, screensAPI } from '../../utils/api';

const ManageShows = () => {
  const [shows, setShows] = useState([]);
  const [movies, setMovies] = useState([]);
  const [screens, setScreens] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    movie_id: '',
    screen_id: '',
    show_time: '',
    price: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [showsRes, moviesRes, screensRes] = await Promise.all([
        showsAPI.getAll(),
        moviesAPI.getAll(),
        screensAPI.getAll()
      ]);
      setShows(showsRes.data);
      setMovies(moviesRes.data);
      setScreens(screensRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await showsAPI.update(editingId, formData);
        alert('Show updated successfully');
      } else {
        await showsAPI.create(formData);
        alert('Show added successfully');
      }
      resetForm();
      fetchData();
    } catch (error) {
      alert('Operation failed');
    }
  };

  const handleEdit = (show) => {
    setFormData({
      movie_id: show.movie_id,
      screen_id: show.screen_id,
      show_time: new Date(show.show_time).toISOString().slice(0, 16),
      price: show.price
    });
    setEditingId(show.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this show?')) {
      try {
        await showsAPI.delete(id);
        alert('Show deleted successfully');
        fetchData();
      } catch (error) {
        alert('Failed to delete show');
      }
    }
  };

  const resetForm = () => {
    setFormData({ movie_id: '', screen_id: '', show_time: '', price: '' });
    setEditingId(null);
    setShowForm(false);
  };

  const formatDateTime = (datetime) => {
    return new Date(datetime).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Shows</h1>
        <div className="flex gap-4">
          <Link to="/admin/movies" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
            Movies
          </Link>
          <Link to="/admin/screens" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
            Screens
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
            {showForm ? 'Cancel' : 'Add Show'}
          </button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Show' : 'Add New Show'}</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <select
              value={formData.movie_id}
              onChange={(e) => setFormData({ ...formData, movie_id: e.target.value })}
              className="px-4 py-2 border rounded"
              required
            >
              <option value="">Select Movie</option>
              {movies.map((movie) => (
                <option key={movie.id} value={movie.id}>{movie.title}</option>
              ))}
            </select>
            <select
              value={formData.screen_id}
              onChange={(e) => setFormData({ ...formData, screen_id: e.target.value })}
              className="px-4 py-2 border rounded"
              required
            >
              <option value="">Select Screen</option>
              {screens.map((screen) => (
                <option key={screen.id} value={screen.id}>{screen.screen_name}</option>
              ))}
            </select>
            <input
              type="datetime-local"
              value={formData.show_time}
              onChange={(e) => setFormData({ ...formData, show_time: e.target.value })}
              className="px-4 py-2 border rounded"
              required
            />
            <input
              type="number"
              step="0.01"
              placeholder="Price"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="px-4 py-2 border rounded"
              required
            />
          </div>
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

      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left">Movie</th>
              <th className="px-4 py-3 text-left">Screen</th>
              <th className="px-4 py-3 text-left">Show Time</th>
              <th className="px-4 py-3 text-left">Price</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {shows.map((show) => (
              <tr key={show.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3 font-semibold">{show.movie_title}</td>
                <td className="px-4 py-3">{show.screen_name}</td>
                <td className="px-4 py-3">{formatDateTime(show.show_time)}</td>
                <td className="px-4 py-3">₹{show.price}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => handleEdit(show)}
                    className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(show.id)}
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

export default ManageShows;
