from typing import Optional
from services.gemini_service import answer_resume_question, analyze_job_match


async def ask_career_twin(resume_data: dict, question: str) -> dict:
    return await answer_resume_question(resume_data, question)


async def evaluate_job_presentation(
    resume_data: dict,
    job_description: str,
    job_title: Optional[str] = None,
    company: Optional[str] = None,
    required_skills: Optional[str] = None,
    presentation_mode: Optional[str] = "Professional",
) -> dict:
    full_jd = job_description
    if job_title or company or required_skills:
        full_jd = (
            f"Job Title: {job_title or 'N/A'}\n"
            f"Company: {company or 'N/A'}\n"
            f"Required Skills: {required_skills or 'N/A'}\n"
            f"Presentation Style: {presentation_mode or 'Professional'}\n\n"
            f"Job Description:\n{job_description}"
        )

    return await analyze_job_match(resume_data, full_jd)