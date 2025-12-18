import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { screensAPI } from '../../utils/api';

const ManageScreens = () => {
  const [screens, setScreens] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    screen_name: '',
    capacity: ''
  });

  useEffect(() => {
    fetchScreens();
  }, []);

  const fetchScreens = async () => {
    try {
      const response = await screensAPI.getAll();
      setScreens(response.data);
    } catch (error) {
      console.error('Error fetching screens:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await screensAPI.update(editingId, formData);
        alert('Screen updated successfully');
      } else {
        await screensAPI.create(formData);
        alert('Screen added successfully');
      }
      resetForm();
      fetchScreens();
    } catch (error) {
      alert('Operation failed');
    }
  };

  const handleEdit = (screen) => {
    setFormData({
      screen_name: screen.screen_name,
      capacity: screen.capacity
    });
    setEditingId(screen.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this screen?')) {
      try {
        await screensAPI.delete(id);
        alert('Screen deleted successfully');
        fetchScreens();
      } catch (error) {
        alert('Failed to delete screen');
      }
    }
  };

  const resetForm = () => {
    setFormData({ screen_name: '', capacity: '' });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Screens</h1>
        <div className="flex gap-4">
          <Link to="/admin/movies" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
            Movies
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
            {showForm ? 'Cancel' : 'Add Screen'}
          </button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Screen' : 'Add New Screen'}</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Screen Name"
              value={formData.screen_name}
              onChange={(e) => setFormData({ ...formData, screen_name: e.target.value })}
              className="px-4 py-2 border rounded"
              required
            />
            <input
              type="number"
              placeholder="Capacity"
              value={formData.capacity}
              onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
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

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left">Screen Name</th>
              <th className="px-4 py-3 text-left">Capacity</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {screens.map((screen) => (
              <tr key={screen.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3 font-semibold">{screen.screen_name}</td>
                <td className="px-4 py-3">{screen.capacity} seats</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => handleEdit(screen)}
                    className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(screen.id)}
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

export default ManageScreens;
