 # EventEase API Design
Auth: POST /api/auth/register, POST /api/auth/login
Events: POST /api/events (admin), GET /api/events (upcoming), GET /api/events/search, PUT /api/events/{id} (admin), DELETE /api/events/{id} (admin), POST /api/events/{id}/add-seats (admin)
Bookings: POST /api/events/{id}/book, GET /api/bookings/me, POST /api/bookings/{id}/cancel
