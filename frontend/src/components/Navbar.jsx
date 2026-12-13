import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = async (e) => {
    e.preventDefault();
    await onLogout();
    navigate("/");
  };

  return (
    <nav className="bg-navy-600 shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-xl font-bold text-white">
            EventEase
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <Link to="/events" className="text-navy-100 hover:text-navy-200 transition-colors">
            Events
          </Link>
          <Link to="/my-bookings" className="text-navy-100 hover:text-navy-200 transition-colors">
            My Bookings
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-navy-100 text-sm">
                {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="px-3 py-1 text-xs text-navy-100 rounded-md hover:bg-navy-500 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1 text-xs text-navy-100 rounded-md hover:bg-navy-500 transition-colors">
                Login
              </Link>
              <Link to="/register" className="px-3 py-1 text-xs text-navy-100 rounded-md hover:bg-navy-500 transition-colors ml-2">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}