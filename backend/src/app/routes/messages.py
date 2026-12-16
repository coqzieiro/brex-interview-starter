from typing import List
from uuid import UUID

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..controllers import messages as messages_controller
from ..database.session import get_db
from ..schemas.message import Message, MessageCreate

router = APIRouter(prefix="/messages", tags=["messages"])


@router.post("/", response_model=Message)
def create_message(message: MessageCreate, db: Session = Depends(get_db)):
    return messages_controller.create_message(message, db)


@router.get("/", response_model=List[Message])
def get_messages(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return messages_controller.get_messages(skip, limit, db)


@router.get("/latest/", response_model=List[Message])
def get_latest_messages(limit: int = 10, db: Session = Depends(get_db)):
    return messages_controller.get_latest_messages(limit, db)


@router.get("/{message_id}", response_model=Message)
def get_message(message_id: UUID, db: Session = Depends(get_db)):
    return messages_controller.get_message(message_id, db)
