# AGENTS.md

## Phase 0: Repository and Requirement Analysis

### Initial Setup
- Fresh repository initialized
- Git initialized with main branch
- Directory structure created under eventease/

### Requirement Analysis
- Created docs/REQUIREMENTS.md - Full requirements analysis document
- Created docs/ARCHITECTURE.md - System architecture design
- Created docs/DATABASE_DESIGN.md - Database entity-relationship design
- Created docs/API_DESIGN.md - Complete API endpoint specification
- Created docs/TEST_PLAN.md - Test strategy and coverage plan

### Design Decisions
- Backend: FastAPI with Python 3, SQLAlchemy 2.x, PostgreSQL
- Frontend: React with Vite, TypeScript, Tailwind CSS
- Database: PostgreSQL with Alembic migrations
- Authentication: JWT with Argon2 password hashing
- Testing: Pytest for backend, Vitest + React Testing Library for frontend
- CI/CD: GitHub Actions with PostgreSQL service

### Edge Cases Identified
- Concurrent booking requests must use row-level locking
- Duplicate event codes must be rejected at both application and database level
- Admin bootstrap must be protected (environment variable only)
- Past events must be excluded from listing
- Fractional ticket counts must be rejected
- Double cancellation must be prevented

### Next Steps
- Phase 1: Project scaffolding (FastAPI + React + PostgreSQL)
- Phase 2: Database and Authentication implementation
- Phase 3: Event Management
- Phase 4: Booking Engine with concurrency protection
- Phase 5: Cancellation logic
- Phase 6: Frontend application
- Phase 7: Integration
- Phase 8: Quality and security review
- Phase 9: CI/CD pipeline
- Phase 10: Final submission

### Current Status
- Repository: Initialized
- Git: Initialized
- Documentation: In progress
- Backend scaffolding: Not started
- Frontend scaffolding: Not started
