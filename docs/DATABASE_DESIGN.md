 # EventEase Database Design
Users: id, name, email (unique), password_hash (Argon2), role (user/admin), created_at
Events: id, event_code (unique), name, venue, category, date_time (UTC), ticket_price (Decimal), available_seats (integer), created_at, updated_at
Bookings: id, user_id (FK), event_id (FK), tickets (positive integer), total_price (Decimal), booked_at, status (confirmed/cancelled)
