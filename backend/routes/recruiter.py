from typing import Optional
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from database.db import get_resume, set_resume_visibility
from services.qa_service import ask_career_twin, evaluate_job_presentation

router = APIRouter(tags=["Recruiter & Public Profile"])


class RecruiterQuestion(BaseModel):
    question: str = Field(min_length=1, max_length=1000)


class JobDescriptionRequest(BaseModel):
    job_description: str = Field(min_length=10, max_length=15000)
    job_title: Optional[str] = None
    company: Optional[str] = None
    required_skills: Optional[str] = None
    presentation_mode: Optional[str] = "Professional"


class VisibilityRequest(BaseModel):
    is_public: bool


@router.post("/career-twin/{resume_id}")
async def career_twin(resume_id: int, request: RecruiterQuestion):
    resume = get_resume(resume_id)
    if resume is None:
        raise HTTPException(status_code=404, detail="Resume not found.")

    try:
        answer = await ask_career_twin(resume["resume_data"], request.question)
    except Exception as error:
        print("Career Twin error:", error)
        raise HTTPException(status_code=502, detail="Unable to generate an answer.")

    return {
        "resume_id": resume_id,
        "question": request.question,
        "answer": answer["answer"],
        "evidence": answer["evidence"],
        "insufficient_information": answer["insufficient_information"],
    }


@router.post("/job-match/{resume_id}")
async def job_match(resume_id: int, request: JobDescriptionRequest):
    resume = get_resume(resume_id)
    if resume is None:
        raise HTTPException(status_code=404, detail="Resume not found.")

    try:
        result = await evaluate_job_presentation(
            resume_data=resume["resume_data"],
            job_description=request.job_description,
            job_title=request.job_title,
            company=request.company,
            required_skills=request.required_skills,
            presentation_mode=request.presentation_mode,
        )
    except Exception as error:
        print("Job Match error:", error)
        raise HTTPException(
            status_code=502, detail="Unable to analyze job description."
        )

    return {"resume_id": resume_id, "job_match": result}


@router.put("/profile/visibility/{resume_id}")
def update_visibility(resume_id: int, request: VisibilityRequest):
    updated = set_resume_visibility(resume_id, request.is_public)
    if not updated:
        raise HTTPException(status_code=404, detail="Resume not found.")
    return {
        "message": "Profile visibility updated.",
        "resume_id": resume_id,
        "is_public": request.is_public,
    }


@router.get("/public-profile/{resume_id}")
def get_public_profile(resume_id: int):
    resume = get_resume(resume_id)
    if resume is None:
        raise HTTPException(status_code=404, detail="Profile not found.")

    if not resume["is_public"]:
        raise HTTPException(
            status_code=403, detail="This profile is currently set to private."
        )

    return {
        "profile_id": resume["id"],
        "resume_data": resume["resume_data"],
        "created_at": resume["created_at"],
    }