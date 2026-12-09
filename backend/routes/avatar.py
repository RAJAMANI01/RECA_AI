
from typing import Optional

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from database.db import (
    get_resume,
    save_avatar_preferences,
    get_avatar_preferences,
)
from services.script_generator import generate_avatar_script
from services.heygen_service import generate_avatar_video

router = APIRouter(prefix="/avatar", tags=["Avatar"])


class AvatarPreferencesRequest(BaseModel):
    user_id: int
    avatar: str
    language: str = "English"
    voice: str = "professional"
    script: Optional[str] = None


class GenerateScriptRequest(BaseModel):
    language: str = "English"
    voice: str = "professional"


class SaveScriptRequest(BaseModel):
    script: str = Field(min_length=1, max_length=1500)


class GenerateVideoRequest(BaseModel):
    script: str = Field(min_length=1, max_length=5000)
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
        raise HTTPException(
            status_code=404,
            detail="Avatar preferences not found.",
        )

    return {"preferences": prefs}


@router.post("/generate-script/{resume_id}")
async def create_avatar_script(
    resume_id: int,
    request: GenerateScriptRequest,
):
    resume = get_resume(resume_id)

    if resume is None:
        raise HTTPException(
            status_code=404,
            detail="Resume not found.",
        )

    user_id = resume.get("user_id")

    if user_id is None:
        raise HTTPException(
            status_code=400,
            detail="This resume is not associated with a user account.",
        )

    preferences = get_avatar_preferences(user_id)

    if preferences is None:
        raise HTTPException(
            status_code=404,
            detail="Please save your avatar preferences first.",
        )

    try:
        script = await generate_avatar_script(
            resume["resume_data"],
            language=request.language,
            voice=request.voice,
        )

        save_avatar_preferences(
            user_id=user_id,
            avatar=preferences["avatar"],
            language=request.language,
            voice=request.voice,
            script=script,
        )

    except Exception as error:
        print("Script generation error:", error)

        raise HTTPException(
            status_code=502,
            detail="Unable to generate and save avatar script.",
        )

    return {
        "resume_id": resume_id,
        "script": script,
        "message": "Avatar script generated and saved successfully!",
    }


# Save manually edited introduction script
@router.post("/save-script/{user_id}")
def save_edited_script(
    user_id: int,
    request: SaveScriptRequest,
):
    preferences = get_avatar_preferences(user_id)

    if preferences is None:
        raise HTTPException(
            status_code=404,
            detail="Avatar preferences not found. Please save your preferences first.",
        )

    edited_script = request.script.strip()

    if not edited_script:
        raise HTTPException(
            status_code=422,
            detail="Script cannot be empty.",
        )

    try:
        updated_preferences = save_avatar_preferences(
            user_id=user_id,
            avatar=preferences["avatar"],
            language=preferences["language"],
            voice=preferences["voice"],
            script=edited_script,
        )

        return {
            "message": "Edited avatar script saved successfully!",
            "preferences": updated_preferences,
        }

    except Exception as error:
        print("Script saving error:", error)

        raise HTTPException(
            status_code=500,
            detail="Unable to save the edited script.",
        )


@router.post("/generate-video")
def create_avatar_video(request: GenerateVideoRequest):
    return generate_avatar_video(
        script=request.script,
        avatar=request.avatar,
        voice=request.voice,
    )
