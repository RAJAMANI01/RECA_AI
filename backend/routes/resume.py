from typing import Optional
from fastapi import APIRouter, UploadFile, File, Form, HTTPException

from services.pdf_extractor import extract_text_from_pdf
from services.docx_extractor import extract_text_from_docx
from services.gemini_service import analyze_resume, ResumeData
from database.db import save_resume, get_resume, get_latest_resume, update_resume

router = APIRouter(tags=["Resume"])


@router.post("/upload-resume")
async def upload_resume(
    file: UploadFile = File(...),
    user_id: Optional[int] = Form(default=None),
):
    filename = (file.filename or "").lower()

    if filename.endswith(".pdf"):
        file_type = "pdf"
    elif filename.endswith(".docx"):
        file_type = "docx"
    else:
        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX files are supported.",
        )

    file_content = await file.read()
    if not file_content:
        raise HTTPException(status_code=400, detail="The uploaded file is empty.")

    try:
        if file_type == "pdf":
            extracted_text = extract_text_from_pdf(file_content)
        else:
            extracted_text = extract_text_from_docx(file_content)
    except Exception:
        raise HTTPException(status_code=400, detail="Unable to read this resume.")

    if not extracted_text.strip():
        raise HTTPException(
            status_code=400, detail="No readable text found in this resume."
        )

    try:
        resume_data = await analyze_resume(extracted_text)
    except Exception as error:
        print("Gemini error:", error)
        raise HTTPException(
            status_code=502,
            detail="Unable to analyze the resume using Gemini AI.",
        )

    try:
        resume_id = save_resume(file.filename, file_type, resume_data, user_id=user_id)
    except Exception as error:
        print("Database error:", error)
        raise HTTPException(
            status_code=500, detail="Unable to save resume information."
        )

    return {
        "message": "Resume uploaded, analyzed and saved successfully!",
        "resume_id": resume_id,
        "filename": file.filename,
        "file_type": file_type,
        "resume_data": resume_data,
    }


@router.get("/resume/latest")
def retrieve_latest_resume(user_id: Optional[int] = None):
    resume = get_latest_resume(user_id=user_id)
    if resume is None:
        raise HTTPException(status_code=404, detail="No resume found.")
    return {"message": "Latest resume retrieved successfully!", "resume": resume}


@router.get("/resume/{resume_id}")
def retrieve_resume(resume_id: int):
    resume = get_resume(resume_id)
    if resume is None:
        raise HTTPException(status_code=404, detail="Resume not found.")
    return {"message": "Resume retrieved successfully!", "resume": resume}


@router.put("/resume/{resume_id}")
def edit_resume(resume_id: int, updated_data: ResumeData):
    existing_resume = get_resume(resume_id)
    if existing_resume is None:
        raise HTTPException(status_code=404, detail="Resume not found.")

    update_resume(resume_id, updated_data.model_dump())
    updated_resume = get_resume(resume_id)

    return {"message": "Resume updated successfully!", "resume": updated_resume}