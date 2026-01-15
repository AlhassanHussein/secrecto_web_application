from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import user, messages
from app.core.config import settings
from app.api.routes import auth



app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
        debug=True  # Add this line temporarily

)
app.include_router(auth.router)

app.include_router(user.router)
app.include_router(messages.router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "Secreto API is running"}

@app.get("/health")
def health_check():
    return {"status": "ok"}
