# RECA_AI — Your Resume. Your Digital Identity.

**RECA_AI** is an AI-powered interactive visual resume and Career Twin platform. It transforms traditional PDF/DOCX resumes into a structured professional dashboard, an evidence-grounded AI recruiter chat, a job-specific match analyzer, a customizable avatar presentation studio, and a shareable public profile.

---

## Features

- **Smart Resume Analysis**: Upload PDF or DOCX resumes to automatically extract structured education, skills, projects, internships, certifications, and achievements using Google Gemini AI.
- **Interactive Career Dashboard**: View your verified profile, technical skills, featured projects, education, experience, and avatar preferences in one place.
- **Evidence-First AI Career Twin**: Interactive recruiter chat that answers questions strictly from verified resume data and cites exact quotes from the resume without inventing qualifications.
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
```

---

## How to Start the Project

### Prerequisites
- **Python 3.10+**
- **Node.js 20+** and **npm**
- A **Google Gemini API Key**

### Step 1: Clone the Repository

```bash
git clone <YOUR_REPO_URL>
cd RECA_AI
```

### Step 2: Start the Backend (FastAPI)

Open a terminal in the project root:

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment (Windows PowerShell)
.\venv\Scripts\Activate.ps1

# Install Python dependencies
pip install -r requirements.txt
```

Create a `.env` file inside the `backend/` folder:

```env
GEMINI_API_KEY=your_gemini_api_key_here
# Optional: HEYGEN_API_KEY=your_heygen_api_key_here
```

Run the backend server:

```bash
uvicorn main:app --reload
```

- Backend API runs at: `http://127.0.0.1:8000`
- Interactive Swagger Docs: `http://127.0.0.1:8000/docs`

### Step 3: Start the Frontend (React + Vite)

Open a **second** terminal in the project root:

```bash
cd frontend
npm install
npm run dev
```

- Frontend app runs at: `http://localhost:5173`

---

## API Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Health check / welcome message |
| `POST` | `/auth/register` | Create a new user account |
| `POST` | `/auth/login` | Authenticate an existing user |
| `POST` | `/upload-resume` | Upload & analyze a PDF/DOCX resume |
| `GET` | `/resume/latest` | Fetch the most recent resume |
| `GET` | `/resume/{resume_id}` | Fetch a specific resume by ID |
| `PUT` | `/resume/{resume_id}` | Update structured resume data |
| `POST` | `/avatar/preferences` | Save avatar style, language, voice & script |
| `GET` | `/avatar/preferences/{user_id}` | Retrieve saved avatar preferences |
| `POST` | `/avatar/generate-script/{resume_id}` | Generate a personalized spoken intro script |
| `POST` | `/avatar/generate-video` | Trigger avatar video generation (or demo fallback) |
| `POST` | `/career-twin/{resume_id}` | Ask the evidence-grounded AI Career Twin |
| `POST` | `/job-match/{resume_id}` | Compare resume against a target job description |
| `PUT` | `/profile/visibility/{resume_id}` | Toggle public/private profile visibility |
| `GET` | `/public-profile/{resume_id}` | Fetch a public digital resume profile |

---

## License

This project is built for educational and portfolio purposes.
