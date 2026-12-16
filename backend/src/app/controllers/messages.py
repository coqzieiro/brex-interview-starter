from uuid import UUID

from fastapi import HTTPException
from sqlalchemy.orm import Session

from ..models.message import Message
from ..schemas.message import MessageCreate


def create_message(message: MessageCreate, db: Session):
    db_message = Message(content=message.content)
    db.add(db_message)
    db.commit()
    db.refresh(db_message)
    return db_message


def get_messages(skip: int, limit: int, db: Session):
    return db.query(Message).offset(skip).limit(limit).all()


def get_latest_messages(limit: int, db: Session):
    return db.query(Message).order_by(Message.created_at.desc()).limit(limit).all()


def get_message(message_id: UUID, db: Session):
    message = db.query(Message).filter(Message.id == message_id).first()
    if message is None:
        raise HTTPException(status_code=404, detail="Message not found")
    return message
