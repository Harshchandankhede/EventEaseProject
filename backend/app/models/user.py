from sqlalchemy import Column, DateTime, String, UUID
from sqlalchemy.orm import mapped_column, Mapped, declarative_base
from sqlalchemy.dialects.postgresql import UUID as PGUUID

Base = declarative_base()

from datetime import datetime


class User(Base):
    __tablename__ = "users"

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    email: Mapped[str] = mapped_column(String(255), unique=True, nullable=False, index=True)
    password_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    role: Mapped[str] = mapped_column(String(20), default="user")
    created_at: Mapped[datetime] = mapped_column(server_default="NOW()")