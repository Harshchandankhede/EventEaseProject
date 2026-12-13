import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function EventCard({ event }) {
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const handleBook = async (tickets) => {
    if (!token) {
      alert("Please login to book tickets");
      navigate("/login");
      return;
    }
    try {
      await bookTickets(event.id, tickets, token);
      // Refresh events or show success
      alert(`Booked ${tickets} tickets successfully!`);
    } catch (err) {
      alert("Booking failed. Not enough seats or event started.");
    }
  };

  return (
    <div className="group bg-white rounded-xl shadow-lg overflow-hidden border-border transition-all hover:shadow-2xl">
      <div className="relative">
        {/* Event image placeholder */}
        <div className="h-64 w-full bg-gradient-to-b from-navy-100 to-navy-200 flex items-end justify-end p-4">
          <span className="text-xs text-navy-500 capitalize">{event.category}</span>
        </div>
        <img
          src="https://images.unsplash.com/photo-1532188331588-c85dabbd215d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
          alt={event.name}
          className="w-full h-64 object-cover transition-opacity duration-300 group-hover:opacity-90"
        />
        {/* Event info overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-4 text-white">
          <h3 className="font-bold text-lg">{event.name}</h3>
          <p className="text-sm opacity-90">
            {event.venue} • {event.date_time.toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="p-4">
        <p className="text-navy-700 text-sm mb-2">
          {event.ticket_price} / ticket
        </p>

        <div className="flex items-baseline gap-2">
          <p className="text-navy-800 font-medium">
            {event.available_seats} seats available
          </p>
        </div>

        {/* Booking form */}
        {token && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const ticketCount = parseInt(
                e.target.elements.ticket_count.value
              );
              if (ticketCount && ticketCount > 0) {
                handleBook(ticketCount);
              }
            }}
          >
            <div className="mb-3">
              <label className="block text-sm font-medium text-navy-700 mb-1">
                Tickets
              </label>
              <input
                type="number"
                min="1"
                max={event.available_seats}
                name="ticket_count"
                required
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-navy-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-navy-600 text-white rounded-md hover:bg-navy-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={event.available_seats < 1}
            >
              {event.available_seats > 0 ? "Book Tickets" : "Sold Out"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}