import React, { useEffect, useState } from "react";
import axios from "axios";

export default function BudgetPage() {
  const [categories, setCategories] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [limit, setLimit] = useState("");
  const [month, setMonth] = useState("");
  const [msg, setMsg] = useState("");

  // Fetch categories for dropdown
  const fetchCategories = async () => {
    try {
      const { data } = await axios.get("https://expense-tracker-be-iguz.onrender.com/api/category/get", {
       withCredentials: true

      });
      setCategories(data);
    } catch (err) {
      console.log(err);
    }
  };

  // Fetch budgets for selected month
  const fetchBudgets = async () => {
    if (!month) return;

    try {
      const { data } = await axios.get(
        
        `https://expense-tracker-be-iguz.onrender.com/api/budgets/get?month=${month}`,

        {
          withCredentials: true

        }
      );
      setBudgets(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchBudgets();
  }, [month]);

  // Submit budget
  const handleSubmit = async (e) => {
    e.preventDefault();

   
    try {
  const { data } = await axios.post(
    "https://expense-tracker-be-iguz.onrender.com/api/budgets/set",
    { categoryId, month, limit },
    { withCredentials: true }
  );

  setMsg(data.message);
  fetchBudgets();
} catch (err) {
  if (err.response?.data?.message) {
    setMsg(err.response.data.message);  // Show “already added”
  } else {
    setMsg("Error setting budget");
  }
}

  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-3xl bg-white p-6 rounded-xl shadow-md">

        <h1 className="text-2xl font-bold text-blue-600 mb-6 text-center">
          Monthly Budget Planner
        </h1>

        {/* Month Input */}
        <div className="mb-6">
          <label className="block font-medium mb-1">Select Month</label>
          <input
            type="month"
            className="border rounded-md p-2 w-full"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          />
        </div>

        {/* Form Message */}
        {msg && (
          <p className="text-center text-green-600 font-semibold mb-4">{msg}</p>
        )}

        {/* Add/Update Budget */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Category Dropdown */}
          <div>
            <label className="block font-medium mb-1">Category</label>
            <select
              className="border p-2 w-full rounded-md"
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

          {/* Limit */}
          <div>
            <label className="block font-medium mb-1">Budget Limit (₹)</label>
            <input
              type="number"
              className="border rounded-md p-2 w-full"
              placeholder="Enter budget..."
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              required
            />
          </div>

          <button className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700">
            Save Budget
          </button>
        </form>

        {/* Budgets List */}
        <h2 className="text-xl font-semibold mt-8 mb-4">Budgets for {month}</h2>

        <div className="space-y-4">
          {budgets.map((budget) => (
            <div
              key={budget._id}
              className="p-4 rounded-lg shadow flex justify-between items-center border-l-4"
              style={{ borderColor: budget.categoryId.color }}
            >
              <div>
                <h3 className="font-semibold text-gray-800">
                  {budget.categoryId.name}
                </h3>
                <p className="text-gray-500">Limit: ₹{budget.limit}</p>
              </div>

              <div
                className="w-6 h-6 rounded-full"
                style={{ backgroundColor: budget.categoryId.color }}
              ></div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
