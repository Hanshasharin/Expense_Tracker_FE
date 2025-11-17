import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function HomePage() {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(true);

  // Format YYYY-MM → MonthName Year
  const formatMonth = (m) => {
    const date = new Date(m + "-01");
    return date.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
  };

  // Fetch report data
  const fetchReport = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(
        `https://expense-tracker-be-iguz.onrender.com/api/report?month=${month}`,
        { withCredentials: true }
      );

      setReport(data);
    } catch (err) {
      console.log(err);
      setReport([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchReport();
  }, [month]);

  const totalLimit = report.reduce((sum, r) => sum + r.limit, 0);
  const totalSpent = report.reduce((sum, r) => sum + r.spent, 0);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-blue-600">
            Welcome to Budget Tracker
          </h1>

          <div className="mt-4 md:mt-0">
            <label className="font-medium mr-2">Select Month:</label>
            <input
              type="month"
              className="border p-2 rounded-md"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            />
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Link to="/category" className="bg-blue-600 text-white p-4 rounded-lg text-center hover:bg-blue-700 transition">
            Categories
          </Link>

          <Link to="/budget" className="bg-green-600 text-white p-4 rounded-lg text-center hover:bg-green-700 transition">
            Budgets
          </Link>

          <Link to="/expense" className="bg-yellow-500 text-white p-4 rounded-lg text-center hover:bg-yellow-600 transition">
            Add Expense
          </Link>

          <Link to="/report" className="bg-purple-600 text-white p-4 rounded-lg text-center hover:bg-purple-700 transition">
            Monthly Report
          </Link>
        </div>

        {/* MONTHLY OVERVIEW */}
        <h2 className="text-2xl font-semibold mb-4">
          Monthly Overview • {formatMonth(month)}
        </h2>

        {loading ? (
          <p className="text-gray-600">Loading...</p>
        ) : report.length === 0 ? (
          <p className="text-gray-500">No report found for {formatMonth(month)}.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

            {report.map((item, index) => {
              const percent = Math.min((item.spent / item.limit) * 100, 100).toFixed(0);

              return (
                <div key={index} className="bg-white p-5 rounded-xl shadow">
                  
                  {/* Category Title */}
                  <h3 className="font-semibold text-lg">{item.category}</h3>

                  {/* MONTH + YEAR LABEL */}
                  <p className="text-sm text-gray-500 mb-2">
                    {formatMonth(month)}
                  </p>

                  {/* Amount */}
                  <p className="text-gray-600">
                    Spent: ₹{item.spent} / ₹{item.limit}
                  </p>

                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 h-3 rounded-full mt-3">
                    <div
                      className={`h-3 rounded-full ${
                        item.spent > item.limit ? "bg-red-600" : "bg-green-600"
                      }`}
                      style={{ width: `${percent}%` }}
                    ></div>
                  </div>

                  {/* Remaining */}
                  <p
                    className={`mt-2 font-semibold ${
                      item.remaining < 0 ? "text-red-600" : "text-green-700"
                    }`}
                  >
                    Remaining: ₹{item.remaining}
                  </p>
                </div>
              );
            })}

          </div>
        )}

        {/* TOTALS */}
        {report.length > 0 && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg shadow flex justify-between">
            <p className="font-semibold text-lg">
              Total Spent: ₹{totalSpent} / ₹{totalLimit}
            </p>

            <p
              className={`font-semibold text-lg ${
                totalSpent > totalLimit ? "text-red-600" : "text-green-700"
              }`}
            >
              Remaining: ₹{totalLimit - totalSpent}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
