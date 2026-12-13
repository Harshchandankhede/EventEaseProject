from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import select, exc
from decimal import Decimal

from app.core.security import get_current_user, is_admin
from app.core.config import settings
from app.database import get_db
from app.models.event import Event
from app.models.booking import Booking
from app.schemas.booking import BookingCreate, BookingResponse


router = APIRouter(prefix="/bookings", tags=["bookings"])


@router.post("/{event_id}/book", response_model=BookingResponse, status_code=201)
def book_tickets(
    event_id: str,
    booking_data: BookingCreate,
    db=Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    """Book tickets for an event."""
    # Check event exists
    event = db.get(Event, event_id)
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Event not found",
        )

    # Check event has not started
    from datetime import datetime, timezone
    if event.date_time < datetime.now(timezone.utc):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot book for an event that has already started",
        )

    # Lock the event row for update using a fresh select
    stmt = select(Event).where(Event.id == event_id)
    result = db.execute(stmt)
    event = result.scalar_one()

    # Check available seats
    if booking_data.tickets > event.available_seats:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Not enough available seats",
        )

    # Calculate total price (historical price snapshot at booking time)
    total_price = Decimal(str(event.ticket_price)) * Decimal(str(booking_data.tickets))

    # Create booking
    new_booking = Booking(
        id=str(uuid4()),
        user_id=str(current_user["id"]),
        event_id=event_id,
        tickets=booking_data.tickets,
        total_price=total_price,
        status="confirmed",
    )
    db.add(new_booking)

    # Deduct seats atomically
    event.available_seats -= booking_data.tickets

    try:
        db.commit()
        db.refresh(new_booking)
    except exc.IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Booking failed due to concurrent request",
        )

    return BookingResponse(
        id=str(new_booking.id),
        user_id=str(new_booking.user_id),
        event_id=str(new_booking.event_id),
        tickets=new_booking.tickets,
        total_price=new_booking.total_price,
        booked_at=new_booking.booked_at,
        status=new_booking.status,
    )


@router.get("/me", response_model=list[BookingResponse])
def get_my_bookings(
    db=Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    """Get the logged-in user's bookings."""
    stmt = select(Booking).where(Booking.user_id == current_user["id"])
    result = db.execute(stmt)
    bookings = result.scalars().all()

    return [
        BookingResponse(
            id=str(b.id),
            user_id=str(b.user_id),
            event_id=str(b.event_id),
            tickets=b.tickets,
            total_price=b.total_price,
            booked_at=b.booked_at,
            status=b.status,
        )
        for b in bookings
    ]


@router.post("/{booking_id}/cancel", response_model=BookingResponse)
def cancel_booking(
    booking_id: str,
    db=Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    """Cancel a booking."""
    # Check booking exists
    stmt = select(Booking).where(Booking.id == booking_id)
    result = db.execute(stmt)
    booking = result.scalar_one_or_none()

    if not booking:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Booking not found",
        )

    # Check ownership
    if booking.user_id != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to cancel this booking",
        )

    # Check booking is confirmed
    if booking.status != "confirmed":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Booking is not in confirmed status",
        )

    # Check event has not started
    event = db.get(Event, booking.event_id)
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Event not found",
        )

    from datetime import datetime, timezone
    if event.date_time < datetime.now(timezone.utc):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot cancel booking for an event that has already started",
        )

    # Mark booking as cancelled and restore seats
    booking.status = "cancelled"
    event.available_seats += booking.tickets

    db.commit()
    db.refresh(booking)

    return BookingResponse(
        id=str(booking.id),
        user_id=str(booking.user_id),
        event_id=str(booking.event_id),
        tickets=booking.tickets,
        total_price=booking.total_price,
        booked_at=booking.booked_at,
        status=booking.status,
    )
