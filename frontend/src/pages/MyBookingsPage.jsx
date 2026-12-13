import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getMyBookings } from "../services/api";

export default function MyBookingsPage() {
  const { user, token } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const data = await getMyBookings(token);
      setBookings(data);
    } catch (err) {
      setError("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [token]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center p-8">
      <span>Loading bookings...</span>
    </div>;
  }

  if (error) {
    return <div className="p-8">Error: {error}</div>;
  }

  return (
    <section className="py-12">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-2xl font-bold text-navy-800 mb-6">
          My Bookings
        </h1>

        {bookings.length === 0
          ? <p className="text-navy-600 text-center">
              No bookings found.
            </p>
          : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-lg shadow p-4 border-border"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-medium text-navy-800">
                      {booking.event_name || booking.event?.name || "Event"}
                    </h4>
                    <p className="text-navy-500 text-sm">
                      {booking.event_date || "Unknown date"}
                    </h4>
                  </div>
                  <span className="text-navy-500 text-sm">
                    {booking.tickets} tickets
                  </span>
                </div>
                <p className="text-navy-700 text-sm">
                  Total: {booking.total_price}
                </p>
                <p className="text-navy-400 text-xs">
                  Booked at: {booking.booked_at ? new Date(booking.booked_at).toLocaleDateString() : "N/A"}
                </p>
                {booking.status === "confirmed" && (
                  <button
                    className="mt-2 w-full py-2 bg-navy-600 text-white rounded-md hover:bg-navy-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={booking.status !== "confirmed"}
                  >
                    Confirmed
                  </button>
                )}
                {booking.status === "cancelled" && (
                  <p className="mt-2 text-navy-400 text-sm">
                    Cancelled
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}