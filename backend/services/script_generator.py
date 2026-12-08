import json
from pydantic import BaseModel
from services.gemini_service import generate_with_retry


class AvatarScriptResponse(BaseModel):
    script: str


async def generate_avatar_script(
    resume_data: dict,
    language: str = "English",
    voice: str = "professional",
) -> str:
    resume_context = json.dumps(resume_data, indent=2, ensure_ascii=False)

    prompt = f"""
    You are RECA_AI Avatar Script Writer.

    Write a concise, natural first-person spoken introduction script (120-180 words)
    for the candidate based ONLY on the verified resume data below.

    Preferences:
    - Language: {language}
    - Tone / Voice style: {voice}

    Rules:
    1. Use only facts present in the resume. Never invent skills, degrees, or projects.
    2. Cover: brief introduction, education, key skills, and 1-2 notable projects or internships.
    3. Keep it natural for spoken presentation (no bullet points or markdown).
    4. Maximum 1400 characters.

    CANDIDATE RESUME:
    {resume_context}
    """

    response = await generate_with_retry(prompt, AvatarScriptResponse)

    if not response.text:
        raise ValueError("Gemini returned an empty script")

    result = AvatarScriptResponse.model_validate_json(response.text)
    return result.script