from sqlalchemy import Column, Integer, String, Boolean, ForeignKey
from sqlalchemy.orm import relationship

from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    phone_number = Column(String(20), unique=True, nullable=False, index=True)
    email_address = Column(String(255), unique=True, nullable=False, index=True)
    hashed_password = Column(String(255), nullable=False)
    role = Column(String(20), nullable=False, default="student")
    is_active = Column(Boolean, default=True, nullable=False)
    is_approved = Column(Boolean, default=False, nullable=False)

    mentor_application = relationship(
        "MentorApplication",
        back_populates="user",
        uselist=False,
        cascade="all, delete-orphan",
    )


class MentorApplication(Base):
    __tablename__ = "mentor_applications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    full_name = Column(String(255), nullable=False)
    university = Column(String(255), nullable=False)
    department = Column(String(255), nullable=False)
    ranking = Column(Integer, nullable=True)
    student_document_path = Column(String(512), nullable=True)
    status = Column(String(50), default="pending", nullable=False)

    user = relationship("User", back_populates="mentor_application")


