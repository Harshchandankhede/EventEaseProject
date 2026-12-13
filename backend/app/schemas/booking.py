from datetime import datetime
from pydantic import BaseModel, Field, validator
from typing import Optional
from decimal import Decimal


class BookingCreate(BaseModel):
    tickets: int = Field(..., ge=1, le=100)

    @validator("tickets")
    def tickets_must_be_integer(cls, v):
        if isinstance(v, bool):
            raise ValueError("Tickets must be an integer, not a boolean")
        if not isinstance(v, int):
            raise ValueError("Tickets must be an integer")
        return v


class BookingResponse(BaseModel):
    id: str
    user_id: str
    event_id: str
    tickets: int
    total_price: Decimal
    booked_at: datetime
    status: str

    class Config:
        from_attributes = True