# app/api/users.py
from fastapi import APIRouter, Depends
from app.models.user import User
from app.db.database import get_db
from sqlalchemy.orm import Session
from app.core.dependencies import get_current_user

router = APIRouter(prefix="/users", tags=["users"])

@router.get("/me")
def get_profile(current_user: User = Depends(get_current_user)):
    contact = getattr(current_user, "email", None) or getattr(current_user, "phone", None)
    return {"username": current_user.username, "contact": contact}

@router.get("/search")
def search_users(username: str, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    results = db.query(User).filter(User.username.ilike(f"%{username}%")).all()
    def contact_of(u):
        return getattr(u, "email", None) or getattr(u, "phone", None)
    return [{"username": u.username, "contact": contact_of(u)} for u in results if u.id != current_user.id]
@router.get("/{user_id}")
def get_user_by_id(user_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        return {"error": "User not found"}
    contact = getattr(user, "email", None) or getattr(user, "phone", None)
    return {"username": user.username, "contact": contact}
@router.get("/")
def list_users(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    users = db.query(User).all()
    def contact_of(u):
        return getattr(u, "email", None) or getattr(u, "phone", None)
    return [{"username": u.username, "contact": contact_of(u)} for u in users if u.id != current_user.id]
 
@router.put("/me")
def update_profile(contact: str | None = None, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    # Accept either email or phone as `contact`. If contact is empty, clear both.
    if contact is None or contact == "":
        if hasattr(current_user, "email"):
            current_user.email = None
        if hasattr(current_user, "phone"):
            current_user.phone = None
    else:
        if "@" in contact:
            if hasattr(current_user, "email"):
                current_user.email = contact
        else:
            if hasattr(current_user, "phone"):
                current_user.phone = contact
    db.commit()
    return {"message": "Profile updated"}
