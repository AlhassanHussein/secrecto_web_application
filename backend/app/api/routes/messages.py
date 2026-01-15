
from fastapi import APIRouter, Depends, HTTPException
from app.core.dependencies import get_current_user
from app.models.user import User
from app.models.message import Message
from app.db.database import get_db
from sqlalchemy.orm import Session
from datetime import datetime
from app.schemas.message import SendMessage

router = APIRouter(prefix="/messages", tags=["messages"])


@router.post("/send")
def send_message(payload: SendMessage, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    receiver = payload.receiver
    message = payload.message
    user = db.query(User).filter(User.username == receiver).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    new_msg = Message(
        receiver_id=user.id,
        content=message,
        created_at=datetime.utcnow()
    )
    db.add(new_msg)
    db.commit()
    return {"status": "Message sent"}




@router.get("/inbox")
def get_inbox(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    messages = db.query(Message).filter(Message.receiver_id == current_user.id, Message.is_favorite==False).all()
    favorites = db.query(Message).filter(Message.receiver_id == current_user.id, Message.is_favorite==True).all()

    return {
        "messages": [{"id": m.id, "message": m.content, "created_at": m.created_at} for m in messages],
        "favorites": [{"id": m.id, "message": m.content, "created_at": m.created_at} for m in favorites]
    }

@router.post("/favorite")
def add_favorite(message_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    msg = db.query(Message).filter(Message.id == message_id, Message.receiver_id == current_user.id).first()
    if not msg:
        return {"error": "Message not found"}

    msg.is_favorite = True
    db.commit()
    return {"status": "ok"}


@router.post("/{message_id}/favorite")
def favorite_message(
    message_id: int,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    msg = db.query(Message).filter(
        Message.id == message_id,
        Message.receiver_id == current_user.id
    ).first()

    msg.is_favorite = 1
    db.commit()
    return {"message": "Saved"}
