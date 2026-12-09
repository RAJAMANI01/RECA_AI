from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database.db import init_db
from routes import auth, resume, avatar, recruiter

# Initialize database
init_db()

app = FastAPI(
    title="RECA_AI",
    description="AI-powered interactive visual resume platform",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount modular route files
app.include_router(auth.router)
app.include_router(resume.router)
app.include_router(avatar.router)
app.include_router(recruiter.router)


@app.get("/")
def home():
    return {
        "message": "Welcome to RECA_AI!",
        "description": "Your AI-powered visual resume platform is running.",
    }