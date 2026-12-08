# RECA_AI — Your Resume. Your Digital Identity.

**RECA_AI** is an AI-powered interactive visual resume and Career Twin platform. It transforms traditional PDF/DOCX resumes into a structured professional dashboard, an evidence-grounded AI recruiter chat, a job-specific match analyzer, a customizable avatar presentation studio, and a shareable public profile.

---

## Features

- **Smart Resume Analysis**: Upload PDF or DOCX resumes to automatically extract structured education, skills, projects, internships, certifications, and achievements using Google Gemini AI.
- **Interactive Career Dashboard**: View your verified profile, technical skills, featured projects, education, experience, and avatar preferences in one place.
- **Evidence-First AI Career Twin**: Interactive recruiter chat that answers questions strictly from verified resume data and cites exact quotes from the resume without hallucinating qualifications.
- **Job-Specific Presentation & Match Analyzer**: Enter a target job title, company, description, and required skills to generate an AI-backed breakdown of matching requirements, gaps, and improvement suggestions.
- **AI Avatar Setup & Presentation Studio**: Customize avatar style, language, and voice personality; auto-generate a personalized spoken introduction script from your resume with interactive preview playback.
- **Shareable Public Profile**: Generate a shareable digital resume link with backend-enforced public/private visibility controls.
- **User Authentication**: Account registration and login backed by SQLite with salted PBKDF2 password hashing.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite, Tailwind CSS v4, React Router, Framer Motion, Lucide React, Axios, Recharts |
| **Backend** | FastAPI, Python, Pydantic, Uvicorn |
| **AI & Document Processing** | Google Gemini API (`google-genai`), PyMuPDF (`fitz`), `python-docx` |
| **Database** | SQLite (`reca_ai.db`) |

---

## Project Structure

```text
RECA_AI/
├── backend/
│   ├── database/
│   │   └── db.py                 # SQLite schema & CRUD helpers
│   ├── routes/
│   │   ├── auth.py               # /auth/register, /auth/login
│   │   ├── resume.py             # /upload-resume, /resume/latest, /resume/{id}
│   │   ├── avatar.py             # /avatar/preferences, /avatar/generate-script, /avatar/generate-video
│   │   └── recruiter.py          # /career-twin, /job-match, /profile/visibility, /public-profile
│   ├── services/
│   │   ├── pdf_extractor.py      # PDF text extraction
│   │   ├── docx_extractor.py     # DOCX text extraction
│   │   ├── gemini_service.py     # Resume parsing, Career Twin Q&A, Job Match
│   │   ├── script_generator.py   # Avatar introduction script generation
│   │   ├── qa_service.py         # Recruiter Q&A & job evaluation orchestration
│   │   └── heygen_service.py     # Optional HeyGen video integration (defaults to demo mode)
│   ├── main.py                   # FastAPI app entry point & CORS config
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api.js                # Central Axios API client
│   │   ├── App.jsx               # Client-side routing
│   │   └── pages/                # Home, Login, Register, UploadResume, AvatarSetup,
│   │                             # Dashboard, AvatarPresentation, CareerTwin,
│   │                             # JobPresentation, ShareProfile, PublicProfile
│   └── package.json
├── .gitignore
└── README.md
