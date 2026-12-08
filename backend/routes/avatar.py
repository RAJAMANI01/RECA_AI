from typing import Optional
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from database.db import get_resume, save_avatar_preferences, get_avatar_preferences
from services.script_generator import generate_avatar_script
from services.heygen_service import generate_avatar_video

router = APIRouter(prefix="/avatar", tags=["Avatar"])


class AvatarPreferencesRequest(BaseModel):
    user_id: int = 1
    avatar: str
    language: str = "English"
    voice: str = "professional"
    script: Optional[str] = None


class GenerateScriptRequest(BaseModel):
    language: str = "English"
    voice: str = "professional"


class GenerateVideoRequest(BaseModel):
    script: str
    avatar: str = "neutral"
    voice: str = "professional"


@router.post("/preferences")
def update_avatar_preferences(request: AvatarPreferencesRequest):
    prefs = save_avatar_preferences(
        user_id=request.user_id,
        avatar=request.avatar,
        language=request.language,
        voice=request.voice,
        script=request.script,
    )
    return {
        "message": "Avatar preferences saved successfully!",
        "preferences": prefs,
    }


@router.get("/preferences/{user_id}")
def fetch_avatar_preferences(user_id: int):
    prefs = get_avatar_preferences(user_id)
    if prefs is None:
        raise HTTPException(status_code=404, detail="Avatar preferences not found.")
    return {"preferences": prefs}


@router.post("/generate-script/{resume_id}")
async def create_avatar_script(resume_id: int, request: GenerateScriptRequest):
    resume = get_resume(resume_id)
    if resume is None:
        raise HTTPException(status_code=404, detail="Resume not found.")

    try:
        script = await generate_avatar_script(
            resume["resume_data"],
            language=request.language,
            voice=request.voice,
        )
    except Exception as error:
        print("Script generation error:", error)
        raise HTTPException(
            status_code=502, detail="Unable to generate avatar script."
        )

    return {"resume_id": resume_id, "script": script}


@router.post("/generate-video")
def create_avatar_video(request: GenerateVideoRequest):
    return generate_avatar_video(
        script=request.script,
        avatar=request.avatar,
        voice=request.voice,
    )