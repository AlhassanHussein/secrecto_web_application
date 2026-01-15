from app.db.database import engine
from app.db.base import Base

# import models here
from app.models.user import User
from app.models.message import Message
from app.models.refresh_token import RefreshToken

def init_db():
    Base.metadata.create_all(bind=engine)

if __name__ == "__main__":
    init_db()
