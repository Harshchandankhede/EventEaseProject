from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import select, and_
from datetime import datetime, timezone
from uuid import uuid4
from typing import Optional

from app.core.security import get_current_user, is_admin
from app.core.config import settings
from app.database import get_db
from app.models.event import Event
from app.models.booking import Booking
from app.schemas.event import EventCreate, EventUpdate, EventResponse, AddSeats

router = APIRouter(prefix="/events", tags=["events"])