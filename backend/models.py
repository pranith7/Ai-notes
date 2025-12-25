from datetime import datetime
from typing import Optional, List
from sqlmodel import Field, SQLModel, Relationship
from sqlalchemy import Column
from pgvector.sqlalchemy import Vector


class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(unique=True, index=True)
    email: str = Field(unique=True, index=True)
    password_hash: str

    notes: List["Note"] = Relationship(back_populates="user")


class Note(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    content: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    user_id: int = Field(foreign_key="user.id")

    # ✅ THIS is the critical fix
    embedding: list[float] | None = Field(
        sa_column=Column(Vector(384))
    )

    user: "User" = Relationship(back_populates="notes")


class UserCreate(SQLModel):
    username: str
    email: str
    password: str


class UserRead(SQLModel):
    id: int
    username: str
    email: str


class Token(SQLModel):
    access_token: str
    token_type: str


class TokenData(SQLModel):
    username: Optional[str] = None


class NoteCreate(SQLModel):
    title: str
    content: str


class NoteRead(SQLModel):
    id: int
    title: str
    content: str
    created_at: datetime
    user_id: int
