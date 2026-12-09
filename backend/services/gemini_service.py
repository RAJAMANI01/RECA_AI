from typing import Optional
from pydantic import BaseModel, Field

import json
import os
import asyncio

from dotenv import load_dotenv
from google import genai
from google.genai import types
from google.genai.errors import APIError


# ==========================================
# 1. GEMINI CLIENT CONFIGURATION
# ==========================================

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY is missing from the .env file")

client = genai.Client(api_key=api_key)


# ==========================================
# 2. AUTOMATIC RETRY FUNCTION
# ==========================================

async def generate_with_retry(prompt, response_schema):

    max_attempts = 3

    for attempt in range(max_attempts):

        try:
            response = await client.aio.models.generate_content(
                model="gemini-3.5-flash-lite",
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    response_schema=response_schema,
                    temperature=0.1
                )
            )

            return response

        except APIError as error:

            if error.code not in [429, 500, 502, 503, 504]:
                raise

            if attempt == max_attempts - 1:
                raise

            wait_time = 2 ** (attempt + 1)

            print(
                f"Gemini temporarily unavailable. "
                f"Retrying in {wait_time} seconds..."
            )

            await asyncio.sleep(wait_time)


# ==========================================
# 3. RESUME DATA SCHEMAS
# ==========================================

class Education(BaseModel):
    degree: Optional[str] = None
    institution: Optional[str] = None
    graduation_year: Optional[str] = None


class Project(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    technologies: list[str] = Field(default_factory=list)


class Internship(BaseModel):
    role: Optional[str] = None
    company: Optional[str] = None
    duration: Optional[str] = None
    description: Optional[str] = None


class ResumeData(BaseModel):
    full_name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    professional_summary: Optional[str] = None

    education: list[Education] = Field(default_factory=list)
    skills: list[str] = Field(default_factory=list)
    projects: list[Project] = Field(default_factory=list)
    internships: list[Internship] = Field(default_factory=list)
    certifications: list[str] = Field(default_factory=list)
    achievements: list[str] = Field(default_factory=list)


# ==========================================
# 4. CAREER TWIN RESPONSE SCHEMAS
# ==========================================

class CareerTwinEvidence(BaseModel):
    section: str
    quote: str


class CareerTwinResponse(BaseModel):
    answer: str

    evidence: list[CareerTwinEvidence] = Field(
        default_factory=list
    )

    insufficient_information: bool = False


# ==========================================
# 5. JOB MATCH RESPONSE SCHEMAS
# ==========================================

class JobMatchItem(BaseModel):
    requirement: str
    status: str
    explanation: str

    evidence: list[str] = Field(
        default_factory=list
    )


class JobMatchResponse(BaseModel):
    overall_assessment: str

    matching_requirements: list[JobMatchItem] = Field(
        default_factory=list
    )

    missing_requirements: list[JobMatchItem] = Field(
        default_factory=list
    )

    improvement_suggestions: list[str] = Field(
        default_factory=list
    )


# ==========================================
# 6. RESUME EXTRACTION
# ==========================================

async def analyze_resume(resume_text: str):

    prompt = f"""
    Analyze the following resume.

    Extract the candidate's information into the
    required structured format.

    Rules:
    1. Use only information present in the resume.
    2. Never invent skills, qualifications or experience.
    3. If information is missing, use null or an empty list.
    4. Keep project descriptions faithful to the resume.
    5. Do not assume information that is not explicitly stated.

    RESUME TEXT:

    {resume_text}
    """

    response = await generate_with_retry(
        prompt,
        ResumeData
    )

    if not response.text:
        raise ValueError("Gemini returned an empty response")

    resume_data = ResumeData.model_validate_json(
        response.text
    )

    return resume_data.model_dump()


# ==========================================
# 7. CAREER TWIN
# ==========================================

async def answer_resume_question(resume_data: dict, question: str):

    resume_context = json.dumps(
        resume_data,
        indent=2,
        ensure_ascii=False
    )

    prompt = f"""
    You are RECA_AI Career Twin.

    Answer recruiter questions using ONLY the
    candidate's resume information below.

    STRICT RULES:

    1. Never invent information.

    2. Distinguish skills, certifications, projects,
       internships and work experience.

    3. A certification does not prove practical
       or professional experience.

    4. Every factual claim should be supported
       by information in the resume.

    5. If information is missing, explain that clearly.

    6. Provide evidence for your answer.

    7. Evidence must contain the exact wording
       copied from the resume data.

    8. Mention the section where the evidence appears.

    9. If the resume does not contain enough
       information, set insufficient_information
       to true.

    10. Never create fake evidence or fake quotes.

    Return the answer in the required JSON structure.

    CANDIDATE RESUME:

    {resume_context}

    RECRUITER QUESTION:

    {question}
    """

    response = await generate_with_retry(
        prompt,
        CareerTwinResponse
    )

    if not response.text:
        raise ValueError("Gemini returned an empty answer")

    result = CareerTwinResponse.model_validate_json(
        response.text
    )

    verified_evidence = []

    for item in result.evidence:

        if item.quote in resume_context:

            verified_evidence.append(
                item.model_dump()
            )

    return {
        "answer": result.answer,
        "evidence": verified_evidence,
        "insufficient_information": result.insufficient_information
    }


# ==========================================
# 8. JOB DESCRIPTION MATCHING
# ==========================================

async def analyze_job_match(resume_data: dict, job_description: str):

    resume_context = json.dumps(
        resume_data,
        indent=2,
        ensure_ascii=False
    )

    prompt = f"""
    You are RECA_AI Job Match Analyzer.

    Compare the candidate's resume with the
    supplied job description.

    STRICT RULES:

    1. Use only information from the resume
       when describing the candidate.

    2. Never invent skills, qualifications,
       projects or experience.

    3. A certification does not automatically
       prove practical experience.

    4. Distinguish between skills, certifications,
       projects and work experience.

    5. A requirement is matching only when the
       resume provides supporting evidence.

    6. Put requirements without sufficient
       supporting evidence under missing_requirements.

    7. Do not assume that a missing requirement
       means the candidate definitely lacks that skill.
       It means the resume does not demonstrate it.

    8. Provide evidence from the resume for
       every matching requirement.

    9. Keep suggestions practical and relevant.

    10. Never modify the candidate's actual
        qualifications or experience.

    CANDIDATE RESUME:

    {resume_context}

    JOB DESCRIPTION:

    {job_description}
    """

    response = await generate_with_retry(
        prompt,
        JobMatchResponse
    )

    if not response.text:
        raise ValueError("Gemini returned an empty response")

    result = JobMatchResponse.model_validate_json(
        response.text
    )

    return result.model_dump()