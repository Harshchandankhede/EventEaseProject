import axios from "axios";

const API_BASE_URL = "http://localhost:8000/api";

// Create axios instance with default headers
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
);

// Set auth token interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authority = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const register = async (name, email, password) => {
  const { data } = await api.post("/auth/register", { name, email, password });
  return data;
};

export const login = async (email, password) => {
  const { data } = await api.post("/auth/login", { email, password });
  return data;
};

export const getMe = async (token) => {
  const { data } = await api.get("/auth/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};

export const logout = async () => {
  // Clear local state
  localStorage.removeItem("token");
};

export const listEvents = async (params = {}) => {
  const { data } = await api.get("/events", { params });
  return data;
};

export const searchEvents = async (filters = {}) => {
  const { data } = await api.get("/events/search", { params: filters });
  return data;
};

export const getEvent = async (id) => {
  const { data } = await api.get(`/events/${id}`);
  return data;
};

export const bookTickets = async (eventId, tickets, token) => {
  const { data } = await api.post(
    `/events/${eventId}/book`,
    { tickets },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return data;
};

export const getMyBookings = async (token) => {
  const { data } = await api.get("/bookings/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};

export const cancelBooking = async (bookingId, token) => {
  const { data } = await api.post(
    `/bookings/${bookingId}/cancel`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return data;
};

export const addSeats = async (eventId, seats, token) => {
  const { data } = await api.post(
    `/events/${eventId}/add-seats`,
    { seats },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return data;
};

export const createEvent = async (eventData, token) => {
  const { data } = await api.post("/events", eventData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};