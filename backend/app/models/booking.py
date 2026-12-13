from sqlalchemy import Column, DateTime, String, UUID, Numeric, ForeignKey
from sqlalchemy.orm import mapped_column, Mapped, declarative_base

Base = declarative_base()
from datetime import datetime


class Booking(Base):
    __tablename__ = "bookings"

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    user_id: Mapped[str] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), nullable=False
    )
    event_id: Mapped[str] = mapped_column(
        ForeignKey("events.id", ondelete="CASCADE"), nullable=False
    )
    tickets: Mapped[int] = mapped_column(nullable=False)
    total_price: Mapped[float] = mapped_column(Numeric(10, 2), nullable=False)
    booked_at: Mapped[datetime] = mapped_column(server_default="NOW()")
    status: Mapped[str] = mapped_column(String(20), default="confirmed")