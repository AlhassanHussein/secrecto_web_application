from pydantic_settings import BaseSettings 
from datetime import timedelta
class Settings(BaseSettings):
    PROJECT_NAME: str = "Secreto API"
    VERSION: str = "0.1.0"
    ALLOWED_ORIGINS: list[str] = ["*"]

settings = Settings()




SECRET_KEY = "CHANGE_ME_TO_RANDOM_SECRET"
ALGORITHM = "HS256"

ACCESS_TOKEN_EXPIRE_MINUTES = 30
REFRESH_TOKEN_EXPIRE_DAYS = 7

