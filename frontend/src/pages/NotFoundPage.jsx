import { useNavigate } from "react-router-dom";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-navy-50 py-12 px-4 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
        <h1 className="text-4xl font-bold text-navy-800 mb-4">
          404 - Page Not Found
        </h1>
        <p className="text-navy-600 text-lg">
          The page you are looking for does not exist.
        </p>
        <div className="mt-6">
          <Link to="/" className="px-4 py-2 bg-navy-600 text-white rounded-md hover:bg-navy-700 transition-colors">
            Go Home
          </Link>
        </div>
        <button
          onClick={() => navigate("/")}
          className="mt-4 px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
        >
          Refresh
        </button>
      </div>
    </div>
  );
}