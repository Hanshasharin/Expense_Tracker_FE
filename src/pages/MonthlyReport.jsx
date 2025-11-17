import React, { useState } from "react";
import axios from "axios";

export default function MonthlyReport() {
  const [month, setMonth] = useState("");
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const getReport = async () => {
    if (!month) {
      setMsg("Please select a month");
      return;
    }

    setLoading(true);
    setMsg("");

    try {
      const { data } = await axios.get(
        `https://expense-tracker-be-iguz.onrender.com/api/report?month=${month}`,
        {
           withCredentials: true

        }
      );
      setReport(data);
    } catch (err) {
      console.log(err);
      setMsg("Failed to load report");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-4xl bg-white p-6 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-blue-600 text-center mb-6">
          Monthly Expense Report
        </h1>

        {/* Month Selector */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Select Month</label>
          <input
            type="month"
            className="border p-2 rounded-md w-full"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          />
        </div>

        <button
          onClick={getReport}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full hover:bg-blue-700"
        >
          View Report
        </button>

        {msg && <p className="text-center text-red-500 mt-3">{msg}</p>}

        {loading && (
          <p className="text-center text-gray-600 mt-4">Loading...</p>
        )}

        {/* Report Cards */}
        <div className="mt-6 space-y-6">
          {report.map((item, index) => {
            const percentage = Math.min(
              (item.spent / item.limit) * 100,
              100
            ).toFixed(0);

            return (
              <div
                key={index}
                className="p-5 bg-gray-50 rounded-xl border shadow-sm"
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold">{item.category}</h2>
                  <span className="text-sm text-gray-600">
                    ₹{item.spent} / ₹{item.limit}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-300 h-3 rounded-full mt-3">
                  <div
                    className={`h-3 rounded-full ${
                      item.spent > item.limit
                        ? "bg-red-600"
                        : "bg-green-600"
                    }`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>

                {/* Stats */}
                <div className="mt-3 flex justify-between text-sm">
                  <span className="text-gray-600">
                    Spent: ₹{item.spent}
                  </span>
                  <span
                    className={`font-semibold ${
                      item.remaining < 0
                        ? "text-red-600"
                        : "text-green-700"
                    }`}
                  >
                    Remaining: ₹{item.remaining}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {report.length === 0 && !loading && (
          <p className="text-center text-gray-500 mt-6">
            No data available. Select a month above.
          </p>
        )}

      </div>
    </div>
  );
}
