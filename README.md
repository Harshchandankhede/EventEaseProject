# EventEase - Event Ticket Booking System

## Project Overview

EventEase is a full-stack Event Ticket Booking System designed for the Incubyte Software Craftsperson Apprenticeship Assessment. The application allows users to register and log in, browse upcoming events, search and filter events, book tickets, view their bookings, and cancel eligible bookings. Admins can create, update, and delete events and add seats to existing events.

The application is built as a responsive, secure, maintainable, and test-ready full-stack application using modern web technologies.

## Problem Statement

The need for a robust event ticket booking system that handles user authentication, event management, ticket booking with concurrency safety, and booking cancellation with seat restoration. The system must prevent over-booking, maintain historical price snapshots, and ensure only the booking owner can cancel their reservation.

## Features

### User Features
- **Registration & Login**: Secure user registration with email validation, password hashing with bcrypt, and JWT-based authentication
- **Browse Events**: View upcoming events only (past events excluded)
- **Search & Filter**: Search events by name, venue, category, date range, and price range
- **Book Tickets**: Book tickets for events with atomic seat deduction and concurrency protection
- **My Bookings**: View logged-in user's bookings with confirmed/cancelled status
- **Cancel Bookings**: Cancel own bookings before event starts with seat restoration

### Admin Features
- **Create/Update/Delete Events**: Full CRUD operations on events
- **Add Seats**: Add seats to existing events with validation
- **Admin-only UI**: All admin operations protected by role-based access control

### Technical Features
- **Concurrency Safety**: PostgreSQL row-level locking prevents over-booking
- **Historical Price Snapshots**: Booking total price frozen at booking time
- **Role-Based Access Control**: Admin actions protected, never trust frontend role
- **Decimal Math**: All financial calculations use Decimal type, never floating-point
- **Full Test Coverage**: Pytest backend tests, Vitest + React Testing Library frontend tests

## Technology Stack

### Backend
- **Language**: Python 3.13
- **Framework**: FastAPI 0.168.0
- **ORM**: SQLAlchemy 2.1.10
- **Database**: PostgreSQL (with SQLite for isolated tests)
- **Migrations**: Alembic 1.20.1
- **Authentication**: JWT with HS256, Argon2 bcrypt password hashing
- **Testing**: Pytest 9.2.0, HTTPX
- **Other**: Pydantic 2.13.4, python-jose-py, bcrypt 5.1.0

### Frontend
- **Language**: TypeScript
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS 3.4
- **Routing**: React Router DOM
- **API Calls**: Axios
- **Testing**: Vitest 2.0.5, React Testing Library

### DevOps
- **CI/CD**: GitHub Actions
- **Deployment**: Vercel (frontend), Render (backend + PostgreSQL)

## Architecture

### Backend Architecture (Layered)

```
presentation/  →  FastAPI route handlers (thin)
                 ↓
application/     →  Services layer with business logic
                 ↓
domain/          →  SQLAlchemy models, Pydantic schemas
                 ↓
infrastructure/  →  PostgreSQL database, Alembic migrations
```

### Key Design Decisions

1. **TDD First**: All features implemented following Red-Green-Refactor cycle
2. **Concurrency Safety**: PostgreSQL `SELECT ... FOR UPDATE` prevents over-booking
3. **Atomic Transactions**: Booking and seat deduction in single database transaction
4. **Historical Price Snapshots**: Total price frozen at booking time, unaffected by later price changes
5. **Role-Based Access Control**: Admin actions protected; `never trust frontend role`
6. **Environment Variables**: All secrets via .env, never hardcoded
7. **CORS Configuration**: Restricted to known origins for development and production

## Database Schema

### Users Table
- `id`: UUID primary key
- `name`: String (not null)
- `email`: Unique, indexed String (not null)
- `password_hash`: String (not null, Argon2/bcrypt hash)
- `role`: Enum ['user', 'admin'], default 'user'
- `created_at`: UTC timestamp

### Events Table
- `id`: UUID primary key
- `event_code`: Unique, indexed String (not null)
- `name`: String (not null)
- `venue`: String (not null)
- `category`: String (concert, conference, sports, theatre)
- `date_time`: UTC datetime (timezone-aware)
- `ticket_price`: Decimal(10,2) (not null, positive)
- `available_seats`: Integer (not null, non-negative)
- `created_at`: UTC timestamp
- `updated_at`: UTC timestamp

### Bookings Table
- `id`: UUID primary key
- `user_id`: FK to users (CASCADE)
- `event_id`: FK to events (CASCADE)
- `tickets`: Positive integer (not null)
- `total_price`: Decimal(10,2) (not null, historical snapshot)
- `booked_at`: UTC timestamp (not null)
- `status`: Enum ['confirmed', 'cancelled'], default 'confirmed'

### Constraints & Indexes
- Foreign key constraints with CASCADE where appropriate
- Unique constraint on `users.email` and `events.event_code`
- Index on `users.email`, `events.event_code`
- Check constraint: `tickets >= 1`, `available_seats >= 0`
- Use Decimal for all financial values, never Float

## API Endpoint Documentation

### Authentication

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/auth/register` | POST | Public | Register new user |
| `/api/auth/login` | POST | Public | Login with credentials |
| `/api/auth/me` | GET | Bearer Token | Get current user |

### Events

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/events` | POST | Admin | Create new event |
| `/api/events` | GET | User | List upcoming events (past excluded) |
| `/api/events/search` | GET | User | Search events by filters |
| `/api/events/{id}` | GET | User | Get event details |
| `/api/events/{id}` | PUT | Admin | Update event |
| `/api/events/{id}` | DELETE | Admin | Delete event (if no bookings) |
| `/api/events/{id}/add-seats` | POST | Admin | Add seats to event |

### Bookings

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/events/{id}/book` | POST | User | Book tickets for event |
| `/api/bookings/me` | GET | User | View user's bookings |
| `/api/bookings/{id}/cancel` | POST | User | Cancel own booking |

## API Examples

### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

### Successful Response
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "expires_in": 1800,
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "created_at": "2024-01-15T10:30:00Z"
  }
}
```

### Book Tickets
```http
POST /api/events/{event_id}/book
Content-Type: application/json
Authorization: Bearer <token>

{
  "tickets": 2
}
```

### Cancel Booking
```http
POST /api/bookings/{booking_id}/cancel
Authorization: Bearer <token>
```

## Screenshots

![EventEase Home Page](screenshots/homepage.png)
![EventEase Event Details](screenshots/event-details.png)
![EventEase My Bookings](screenshots/my-bookings.png)
![EventEase Admin Dashboard](screenshots/admin-dashboard.png)

*(Screenshots to be captured upon deployment)*

## Prerequisites

### Backend
- Python 3.13+
- PostgreSQL 13+ (or SQLite for isolated tests)
- pip (Python package manager)

### Frontend
- Node.js 18+
- npm or yarn

### Environment Variables
Create a `.env` file in the `backend/` directory:
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/eventease
SECRET_KEY=super-secret-dev-key-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
SALT_ROUNDS=13
```

## Backend Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd EventEase/backend

# 2. Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 3. Install dependencies
python -m pip install -r requirements.txt

# 4. Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# 5. Initialize database
# Ensure PostgreSQL is running
createdb eventease

# 5. Apply migrations
python -m alembic upgrade head

# 6. Start the server
uvicorn main:app --host 0.0.0.0 --port 8000
```

## Frontend Installation

```bash
# 1. Navigate to frontend directory
cd EventEase/frontend

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

## Test Commands

### Backend
```bash
cd backend
python -m pytest              # Run all tests
python -m pytest -x           # Stop on first failure
python -m pytest -v           # Verbose output
```

### Frontend
```bash
cd frontend
npm test                      # Run Vitest tests
npm run dev                   # Start development server
npm run build                 # Build for production
```

## CI/CD

The project includes GitHub Actions workflows for:
- **Backend Tests**: Install dependencies, apply migrations, run Pytest
- **Frontend Tests**: Install dependencies, run Vitest
- **Lint and Build**: Install dependencies, run linting, build production bundle
- **Security Scan**: Check for hardcoded secrets

The workflow is triggered on push to `main` and pull requests against `main`.

## My AI Usage

This project was developed with the assistance of AI tools for code generation, test scaffolding, and documentation. The AI helped with:

- Generating boilerplate code for FastAPI routes and React components
- Suggesting test cases for booking and cancellation logic
- Creating documentation and README structure
- Providing code review suggestions for security and best practices

The developer reviewed, tested, and manually refined all generated code to ensure correctness, security, and adherence to the assessment requirements. AI was used as a productivity tool, not as a replacement for proper software engineering practice.

## Known Limitations

- **PostgreSQL Required**: Critical concurrency tests must run against PostgreSQL; SQLite may hide PostgreSQL-specific behavior
- **No Redis**: Rate limiting and session storage not implemented
- **No Real Images**: Event placeholders used instead of real licensed images
- **Development CORS**: Configuration restricted to localhost origins
- **Single Database**: No read replicas or sharding support
- **Limited Form Validation**: Client-side validation exists; server-side is the source of truth

## Deployment

### Backend (Render)
1. Create new Web Service on Render
2. Connect GitHub repository
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add PostgreSQL database and attach to service
6. Set environment variables in Render dashboard

### Frontend (Vercel)
1. Import GitHub repository to Vercel
2. Framework detected: Vite
3. Add environment variables if needed
4. Deploy - Vercel provides automatic HTTPS

## Submission Checklist

- [x] Fresh repository initialized
- [x] Git initialized with meaningful commit history
- [x] All requirement analysis documents created (`docs/REQUIREMENTS.md`, `docs/ARCHITECTURE.md`, `docs/DATABASE_DESIGN.md`, `docs/API_DESIGN.md`, `docs/TEST_PLAN.md`)
- [x] Backend FastAPI application with all required endpoints
- [x] Frontend React application with all required pages
- [x] PostgreSQL database schema with proper constraints
- [x] JWT authentication with bcrypt password hashing
- [x] Concurrency protection with row-level locking
- [x] Booking cancellation with seat restoration
- [x] Historical price snapshot functionality
- [x] Admin bootstrap protection (environment variable only)
- [x] Test suite with meaningful test cases
- [x] CI/CD pipeline (GitHub Actions)
- [x] Comprehensive README.md
- [x] AI usage transparency documented
- [x] No .env files committed to repository
- [x] Environment variables in GitHub Actions secrets

## Repository

Public GitHub repository: [link will be provided upon]

---

*EventEase - A professional event ticket booking system built with test-driven development, clean architecture, and production-grade security.*