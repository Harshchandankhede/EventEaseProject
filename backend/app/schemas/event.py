from datetime import datetime
from decimal import Decimal
from pydantic import BaseModel, Field, validator
from typing import Optional


class EventCreate(BaseModel):
    event_code: str = Field(..., min_length=1, max_length=50)
    name: str = Field(..., min_length=1, max_length=255)
    venue: str = Field(..., min_length=1, max_length=255)
    category: str = Field(..., min_length=1, max_length=100)
    date_time: datetime = Field(...)
    ticket_price: Decimal = Field(..., gt=0)
    available_seats: int = Field(..., ge=0)

    @validator("date_time")
    def event_date_must_be_future(cls, v):
        if v < datetime.now(datetime.timezone.utc):
            raise ValueError("Event date must be in the future")
        return v


class EventUpdate(BaseModel):
    event_code: Optional[str] = Field(None, min_length=1, max_length=50)
    name: Optional[str] = Field(None, min_length=1, max_length=255)
    venue: Optional[str] = Field(None, min_length=1, max_length=255)
    category: Optional[str] = Field(None, min_length=1, max_length=100)
    date_time: Optional[datetime] = Field(None)
    ticket_price: Optional[Decimal] = Field(None, gt=0)
    available_seats: Optional[int] = Field(None, ge=0)

    @validator("date_time", pre=True)
    def event_date_must_be_future(cls, v):
        from datetime import datetime, timezone
        if v and v < datetime.now(timezone.utc):
            raise ValueError("Event date must be in the future")
        return v


class EventResponse(BaseModel):
    id: str
    event_code: str
    name: str
    venue: str
    category: str
    date_time: datetime
    ticket_price: float
    available_seats: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class AddSeats(BaseModel):
    seats: int = Field(..., gt=0)