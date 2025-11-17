import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white py-4 shadow-md">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">

        {/* Logo / Title */}
        <h1 className="text-2xl font-bold">Budget Tracker</h1>

        {/* Signup Link */}
        <Link
          to="/signup"
          className="bg-white text-blue-600 px-4 py-1 rounded-md font-medium hover:bg-gray-200 transition"
        >
          Sign Up
        </Link>

      </div>
    </header>
  );
}
