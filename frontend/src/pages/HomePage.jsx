import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { listEvents, searchEvents } from "../services/api";
import { AddSeats } from "../components/SearchFilters";
import Card from "./EventCard";

export default function HomePage() {
  const { user, token } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useState({
    name: "",
    venue: "",
    category: "",
    min_price: "",
    max_price: "",
  });

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const data = await listEvents();
      setEvents(data);
    } catch (err) {
      setError("Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const data = await searchEvents(searchParams);
      setEvents(data);
    } catch (err) {
      setError("Search failed");
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center p-8">
      <span>Loading events...</span>
    </div>;
  }

  if (error) {
    return <div className="p-8">Error: {error}</div>;
  }

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-navy-800 mb-6">
          Upcoming Events
        </h1>

        <form
          className="bg-white rounded-lg shadow p-4 mb-6 border"
          onSubmit={handleSearch}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1">
                Event Name
              </label>
              <input
                type="text"
                placeholder="e.g., Concert, Conference"
                value={searchParams.name}
                onChange={(e) =>
                  setSearchParams({ ...searchParams, name: e.target.value })
                }
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-navy-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1">
                Venue
              </label>
              <input
                type="text"
                placeholder="e.g., Madison Square Garden"
                value={searchParams.venue}
                onChange={(e) =>
                  setSearchParams({ ...searchParams, venue: e.target.value })
                }
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-navy-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1">
                Category
              </label>
              <select
                value={searchParams.category}
                onChange={(e) =>
                  setSearchParams({ ...searchParams, category: e.target.value })
                }
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-navy-500"
              >
                <option value="">All Categories</option>
                <option value="concert">Concert</option>
                <option value="conference">Conference</option>
                <option value="sports">Sports</option>
                <option value="theatre">Theatre</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="mt-4 w-full py-2 bg-navy-600 text-white rounded-md hover:bg-navy-700 transition-colors"
          >
            Search Events
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <Card key={event.id} event={event} canBook={!!token} />
        ))}
      </div>

      {events.length === 0 && (
        <div className="col-span-full text-center py-8">
          <p className="text-navy-600">No events found.</p>
        </div>
      )}
    </section>
  );
}