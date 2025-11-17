import React, { useEffect, useState } from "react";
import axios from "axios";

const ExpensePage = () => {
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  // Fetch categories from backend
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

  // Submit expense
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        "https://expense-tracker-be-iguz.onrender.com/api/expenses/add",
        { categoryId, amount, date },
        { withCredentials: true }
      );

      setMessage(
        data.overBudget
          ? `⚠️ Over Budget! You spent ₹${data.spent} / ₹${data.limit}`
          : `✅ Expense added! Spent ₹${data.spent} / ₹${data.limit}`
      );

      setCategoryId("");
      setAmount("");
      setDate("");
    } catch (err) {
      console.log(err);
      setMessage("❌ Error adding expense");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-2xl font-bold text-center mb-6 text-blue-600">
          Add Expense
        </h1>

        {message && (
          <p className="mb-4 text-center font-semibold text-red-500">{message}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Category Dropdown */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Category</label>
            <select
              className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              required
            >
              <option value="">-- Select Category --</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Amount */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Amount</label>
            <input
              type="number"
              className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400"
              placeholder="Enter Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Date</label>
            <input
              type="date"
              className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition"
          >
            Add Expense
          </button>

        </form>
      </div>
    </div>
  );
};

export default ExpensePage;
