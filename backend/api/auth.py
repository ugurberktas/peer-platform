from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from passlib.context import CryptContext

from database import get_db
from models import MentorApplication, User

router = APIRouter(prefix="/auth", tags=["auth"])

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class MentorRegisterRequest(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=255)
    phone_number: str = Field(..., min_length=10, max_length=20)
    email_address: EmailStr
    password: str = Field(..., min_length=6)
    university: str = Field(..., min_length=2, max_length=255)
    department: str = Field(..., min_length=2, max_length=255)
    ranking: int | None = Field(default=None, ge=1)
    student_document_path: str | None = Field(default=None, max_length=512)


class MentorRegisterResponse(BaseModel):
    user_id: int
    application_id: int
    status: str
    message: str


@router.post("/mentor/register", response_model=MentorRegisterResponse, status_code=status.HTTP_201_CREATED)
def register_mentor(request: MentorRegisterRequest, db: Session = Depends(get_db)):
    existing_user = (
        db.query(User)
        .filter(
            (User.phone_number == request.phone_number)
            | (User.email_address == request.email_address)
        )
        .first()
    )
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Bu telefon numarası veya e-posta ile zaten bir hesap bulunuyor.",
        )

    hashed_password = pwd_context.hash(request.password)

    new_user = User(
        phone_number=request.phone_number,
        email_address=request.email_address,
        hashed_password=hashed_password,
        role="mentor",
        is_active=True,
        is_approved=False,
    )

    db.add(new_user)
    try:
        db.flush()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Kullanıcı oluşturulurken bir hata oluştu.",
        )

    mentor_application = MentorApplication(
        user_id=new_user.id,
        full_name=request.full_name,
        university=request.university,
        department=request.department,
        ranking=request.ranking,
        student_document_path=request.student_document_path,
        status="pending",
    )

    db.add(mentor_application)
    db.commit()
    db.refresh(new_user)
    db.refresh(mentor_application)

    return MentorRegisterResponse(
        user_id=new_user.id,
        application_id=mentor_application.id,
        status=mentor_application.status,
        message="Mentör başvurusu alındı. Onay süreci başlatıldı.",
    )

