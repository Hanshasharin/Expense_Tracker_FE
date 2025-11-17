import React, { useState, useEffect } from "react";
import axios from "axios";

const CategoryPage = () => {
  const [name, setName] = useState("");
  const [color, setColor] = useState("#000000");
  const [categories, setCategories] = useState([]);
  const [message, setMessage] = useState("");

  // For editing
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editColor, setEditColor] = useState("#000000");

  // Fetch all categories
  const fetchCategories = async () => {
    try {
      const { data } = await axios.get("https://expense-tracker-be-iguz.onrender.com/api/category/get", {
        withCredentials: true,
      });
      setCategories(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Create new category
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "https://expense-tracker-be-iguz.onrender.com/api/category/create",
        { name, color },
        { withCredentials: true }
      );

      setMessage("Category added successfully!");
      setName("");
      setColor("#000000");
      fetchCategories();
    } catch (err) {
      console.log(err);
      setMessage("Error adding category");
    }
  };

  // Start editing (populate form)
  const handleEdit = (cat) => {
    setEditId(cat._id);
    setEditName(cat.name);
    setEditColor(cat.color);
  };

  // Save edited category
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.put(
        `https://expense-tracker-be-iguz.onrender.com/api/category/update/${editId}`,
        { name: editName, color: editColor },
        { withCredentials: true }
      );

      setMessage(data.message);
      setEditId(null);
      fetchCategories();
    } catch (err) {
      console.log(err);
      setMessage("Error updating category");
    }
  };

  // Delete category
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;

    try {
      await axios.delete(
        `https://expense-tracker-be-iguz.onrender.com/api/category/delete/${id}`,
        { withCredentials: true }
      );

      setMessage("Category deleted");
      fetchCategories();
    } catch (err) {
      console.log(err);
      setMessage("Error deleting category");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-3xl bg-white p-6 rounded-xl shadow-md">

        <h1 className="text-2xl font-bold text-blue-600 mb-6 text-center">
          Manage Categories
        </h1>

        {/* Message */}
        {message && (
          <p className="text-center text-green-600 font-semibold mb-4">
            {message}
          </p>
        )}

        {/* ADD FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium">Category Name</label>
            <input
              type="text"
              className="w-full border p-2 rounded"
              placeholder="e.g., Food, Travel"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block font-medium">Choose Color</label>
            <input
              type="color"
              className="w-16 h-10 border rounded"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700"
          >
            Add Category
          </button>
        </form>

        {/* Category List */}
        <h2 className="text-xl font-semibold mt-8 mb-4">Your Categories</h2>

        <div className="grid grid-cols-2 gap-4">
          {categories.map((cat) => (
            <div
              key={cat._id}
              className="p-4 rounded-lg shadow flex items-center justify-between"
              style={{ borderLeft: `6px solid ${cat.color}` }}
            >
              <span className="font-medium">{cat.name}</span>

              <div className="flex gap-3 items-center">
                <div
                  className="w-6 h-6 rounded-full"
                  style={{ backgroundColor: cat.color }}
                ></div>

                <button
                  className="text-blue-600 underline"
                  onClick={() => handleEdit(cat)}
                >
                  Edit
                </button>

                <button
                  className="text-red-600 underline"
                  onClick={() => handleDelete(cat._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* EDIT POPUP FORM */}
        {editId && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
            <div className="bg-white p-6 rounded-xl shadow-md w-96">
              <h2 className="text-xl font-bold mb-4">Edit Category</h2>

              <form onSubmit={handleUpdate} className="space-y-4">
                <div>
                  <label className="block font-medium">Category Name</label>
                  <input
                    type="text"
                    className="w-full border p-2 rounded"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block font-medium">Choose Color</label>
                  <input
                    type="color"
                    className="w-16 h-10 border rounded"
                    value={editColor}
                    onChange={(e) => setEditColor(e.target.value)}
                  />
                </div>

                <div className="flex gap-4 justify-end">
                  <button
                    type="button"
                    onClick={() => setEditId(null)}
                    className="px-4 py-2 bg-gray-300 rounded"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-green-600 text-white rounded"
                  >
                    Update
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default CategoryPage;
