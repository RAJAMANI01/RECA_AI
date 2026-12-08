from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from database.db import create_user, authenticate_user

router = APIRouter(prefix="/auth", tags=["Authentication"])


class RegisterRequest(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: str = Field(min_length=3, max_length=255)
    password: str = Field(min_length=8, max_length=128)


class LoginRequest(BaseModel):
    email: str = Field(min_length=3, max_length=255)
    password: str = Field(min_length=1, max_length=128)


@router.post("/register")
def register(request: RegisterRequest):
    user = create_user(request.name, request.email, request.password)
    if user is None:
        raise HTTPException(
            status_code=400,
            detail="An account with this email already exists.",
        )
    return {"message": "Account created successfully!", "user": user}


@router.post("/login")
def login(request: LoginRequest):
    user = authenticate_user(request.email, request.password)
    if user is None:
        raise HTTPException(status_code=401, detail="Invalid email or password.")
    return {"message": "Login successful!", "user": user}