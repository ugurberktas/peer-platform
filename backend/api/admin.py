from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database import get_db
from models import MentorApplication, User
from services.email import send_approval_email

router = APIRouter(prefix="/admin", tags=["admin"])


class AdminActionResponse(BaseModel):
    application_id: int
    mentor_id: int
    status: str
    message: str


class MentorApplicationItem(BaseModel):
    id: int
    user_id: int
    full_name: str
    university: str
    department: str
    status: str
    email_address: str
    phone_number: str

    class Config:
        from_attributes = True


def _get_application_or_404(application_id: int, db: Session) -> MentorApplication:
    application = (
        db.query(MentorApplication)
        .filter(MentorApplication.id == application_id)
        .first()
    )
    if not application:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Mentör başvurusu bulunamadı.",
        )
    return application


@router.get("/applications", response_model=list[MentorApplicationItem])
def list_pending_applications(db: Session = Depends(get_db)):
    applications = (
        db.query(MentorApplication)
        .join(User, MentorApplication.user_id == User.id)
        .filter(MentorApplication.status == "pending")
        .all()
    )

    return [
        MentorApplicationItem(
            id=application.id,
            user_id=application.user_id,
            full_name=application.full_name,
            university=application.university,
            department=application.department,
            status=application.status,
            email_address=application.user.email_address,
            phone_number=application.user.phone_number,
        )
        for application in applications
    ]


@router.post("/approve/{application_id}", response_model=AdminActionResponse)
def approve_application(application_id: int, db: Session = Depends(get_db)):
    application = _get_application_or_404(application_id, db)
    user: User | None = db.query(User).filter(User.id == application.user_id).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Başvuruya ait kullanıcı bulunamadı.",
        )

    application.status = "approved"
    user.is_approved = True

    db.commit()
    db.refresh(application)
    db.refresh(user)

    if user.email_address:
        send_approval_email(recipient=user.email_address, status="Onaylandı")

    return AdminActionResponse(
        application_id=application.id,
        mentor_id=user.id,
        status=application.status,
        message="Mentör başvurusu onaylandı.",
    )


@router.post("/reject/{application_id}", response_model=AdminActionResponse)
def reject_application(application_id: int, db: Session = Depends(get_db)):
    application = _get_application_or_404(application_id, db)
    user: User | None = db.query(User).filter(User.id == application.user_id).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Başvuruya ait kullanıcı bulunamadı.",
        )

    application.status = "rejected"
    user.is_approved = False

    db.commit()
    db.refresh(application)
    db.refresh(user)

    if user.email_address:
        send_approval_email(recipient=user.email_address, status="Reddedildi")

    return AdminActionResponse(
        application_id=application.id,
        mentor_id=user.id,
        status=application.status,
        message="Mentör başvurusu reddedildi.",
    )

