import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { listEvents, createEvent, addSeats } from "../services/api";

export default function AdminDashboard() {
  const { user, token } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newEvent, setNewEvent] = useState({
    event_code: "",
    name: "",
    venue: "",
    category: "",
    date_time: "",
    ticket_price: "",
    available_seats: "",
  });
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [addSeatsForm, setAddSeatsForm] = useState({ event_id: "", seats: "" });
  const [addSeatsError, setAddSeatsError] = useState("");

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

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      const data = await createEvent(newEvent, token);
      setEvents((prev) => [data, ...prev]);
      setShowForm(false);
      setNewEvent({
        event_code: "",
        name: "",
        venue: "",
        category: "",
        date_time: "",
        ticket_price: "",
        available_seats: "",
      });
    } catch (err) {
      setError("Failed to create event");
    }
  };

  const handleEditEvent = async (eventId) => {
    try {
      const index = events.findIndex((e) => e.id === eventId);
      if (index !== -1) {
        setNewEvent({ ...events[index] });
        setShowForm(true);
      }
    } catch (err) {
      setError("Failed to load event for editing");
    }
  };

  const handleUpdateEvent = async (e) => {
    e.preventDefault();
    try {
      const data = await createEvent(newEvent, token);
      setEvents(events.map((e) => (e.id === newEvent.id ? data : e)));
      setShowForm(false);
      setNewEvent({
        event_code: "",
        name: "",
        venue: "",
        category: "",
        date_time: "",
        ticket_price: "",
        available_seats: "",
      });
    } catch (err) {
      setError("Failed to update event");
    }
  };

  const handleAddSeats = async (e) => {
    e.preventDefault();
    try {
      await addSeats(addSeatsForm.event_id, parseInt(addSeatsForm.seats), token);
      setEvents(
        events.map((e) =>
          e.id === addSeatsForm.event_id ? { ...e, available_seats: e.available_seats + parseInt(addSeatsForm.seats) } : e
        )
      );
      setAddSeatsForm({ event_id: "", seats: "" });
      setAddSeatsError("");
    } catch (err) {
      setAddSeatsError("Failed to add seats");
    }
  };

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-navy-800 mb-6">
          Admin Dashboard
        </h1>

        {error && (
          <div className="mb-4 p-3 bg-red-100 rounded border-red-400 text-red-800">
            {error}
          </div>
        )}

        {/* Create Event Form */}
        {showForm ? (
          <div className="mb-6 p-4 bg-white rounded-lg shadow border-border">
            <h3 className="text-lg font-medium text-navy-800 mb-4">
              {editingEvent ? "Edit Event" : "Create New Event"}
            </h3>
            <form onSubmit={editingEvent ? handleUpdateEvent : handleCreateEvent}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1">
                    Event Code
                  </label>
                  <input
                    type="text"
                    value={newEvent.event_code}
                    onChange={(e) => setNewEvent({ ...newEvent, event_code: e.target.value })}
                    required
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-navy-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={newEvent.name}
                    onChange={(e) => setNewEvent({ ...newEvent, name: e.target.value })}
                    required
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-navy-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1">
                    Category
                  </label>
                  <select
                    value={newEvent.category}
                    onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
                    required
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-navy-500"
                  >
                    <option value="">Select Category</option>
                    <option value="concert">Concert</option>
                    <option value="conference">Conference</option>
                    <option value="sports">Sports</option>
                    <option value="theatre">Theatre</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1">
                    Venue
                  </label>
                  <input
                    type="text"
                    value={newEvent.venue}
                    onChange={(e) => setNewEvent({ ...newEvent, venue: e.target.value })}
                    required
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-navy-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1">
                    Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={newEvent.date_time}
                    onChange={(e) => setNewEvent({ ...newEvent, date_time: e.target.value })}
                    required
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-navy-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1">
                    Ticket Price
                  </label>
                  <input
                    type="number"
                    value={newEvent.ticket_price}
                    onChange={(e) => setNewEvent({ ...newEvent, ticket_price: e.target.value })}
                    required
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-navy-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1">
                  Available Seats
                </label>
                <input
                  type="number"
                  value={newEvent.available_seats}
                  onChange={(e) => setNewEvent({ ...newEvent, available_seats: e.target.value })}
                  required
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-navy-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-navy-600 text-white rounded-md hover:bg-navy-700 transition-colors"
            >
              {editingEvent ? "Update Event" : "Create Event"}
            </button>
          </form>
        ) : (
          <button
            onClick={() => setShowForm(true)}
            className="w-full py-2 bg-navy-600 text-white rounded-md hover:bg-navy-700 transition-colors mb-6"
          >
            Create New Event
          </button>
        )}

        {/* Events Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow-sm border-border">
            <thead>
              <tr className="border-b border-border text-navy-700 text-left text-sm font-bold uppercase">
                <th className="p-4">Event Code</th>
                <th className="p-4">Name</th>
                <th className="p-4">Venue</th>
                <th className="p-4">Category</th>
                <th className="p-4">Seats</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event.id} className="border-b border-gray-100">
                  <td className="p-4 capitalize font-medium text-navy-800">{event.event_code}</td>
                  <td className="p-4 text-navy-800">{event.name}</td>
                  <td className="p-4 text-navy-600">{event.venue}</td>
                  <td className="p-4 text-navy-500 capitalize">{event.category}</td>
                  <td className="p-4 text-navy-600">{event.available_seats}</td>
                  <td className="p-4">
                    <button
                      onClick={() => handleEditEvent(event.id)}
                      className="text-navy-500 hover:text-navy-700 mr-2 text-sm underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setAddSeatsForm({ event_id: event.id, seats: "" })}
                      className="text-navy-500 hover:text-navy-700 text-sm underline"
                    >
                      Add Seats
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add Seats Form */}
        {editingEvent && (
          <div className="mt-6 p-4 bg-white rounded-lg shadow border-border">
            <h3 className="text-lg font-medium text-navy-800 mb-4">
              Add Seats to Event
            </h3>
            <form onSubmit={handleAddSeats}>
              <input
                type="hidden"
                value={editingEvent}
                name="event_id"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1">
                    Seats to Add
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={addSeatsForm.seats}
                    onChange={(e) => setAddSeatsForm({ ...addSeatsForm, seats: e.target.value })}
                    required
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-navy-500"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-navy-600 text-white rounded-md hover:bg-navy-700 transition-colors"
              >
                Add Seats
              </button>
            </form>
          </div>
        )}

        {/* Error state */}
        {loading && <p className="mt-6 text-navy-500">Loading events...</p>}
        {error && !showForm && <p className="mt-6 text-navy-500">{error}</p>}
      </div>
    </section>
  );
}