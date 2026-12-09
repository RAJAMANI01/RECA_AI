# RECA_AI – Your Resume. Your Digital Identity.

**RECA_AI** is an AI-powered interactive visual resume platform that transforms traditional resumes into intelligent, interactive career profiles. It helps candidates present their education, technical skills, projects and experience while allowing recruiters to explore candidate information through AI-powered conversations.

## 🚀 Project Overview

Traditional resumes provide limited ways for candidates to showcase their professional journey. RECA_AI addresses this by combining Artificial Intelligence, resume analysis and interactive presentation features into a single platform.

Users can upload their resumes, generate AI-powered professional introductions, interact with an AI Career Twin and analyze their resumes against job descriptions.

## ✨ Key Features

### 1. User Authentication
- User registration and login.
- Password hashing in the backend.
- User-specific application data.

### 2. AI Resume Analysis
- Upload resumes in PDF and DOCX formats.
- Extract resume text using document-processing libraries.
- Analyze resume content using Google Gemini.
- Identify education, skills, projects, internships, certifications and achievements.
- Display extracted information on the dashboard.

### 3. Interactive Dashboard
- View extracted resume information.
- Explore education, skills, projects and experience.
- Access the application's AI-powered features.

### 4. AI Avatar Setup
- Select an avatar style.
- Choose a preferred language.
- Select a voice style.
- Save avatar preferences.

### 5. AI Avatar Introduction
- Generate professional introduction scripts using Google Gemini.
- Generate introductions based on uploaded resume information.
- Edit generated scripts.
- Save edited scripts in the database.
- Preview the avatar using a visual animation.

### 6. AI Career Twin
- Ask questions about the candidate's resume.
- Generate AI-powered answers using resume information.
- Display supporting evidence from the resume.
- Indicate when the resume does not contain sufficient information.

### 7. AI Job Description Matching
- Enter a job title, company and job description.
- Analyze resume information against job requirements.
- Identify matching and missing requirements.
- Generate improvement suggestions.
- Display supporting resume evidence.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Data Visualization | Recharts |
| API Communication | Axios |
| Backend | Python, FastAPI |
| Database | SQLite |
| AI Integration | Google Gemini API |
| Resume Processing | PyMuPDF, python-docx |
| API Documentation | FastAPI Swagger UI |
| Version Control | Git and GitHub |

## 📁 Project Structure

```text
RECA_AI/
│
├── backend/
│   ├── database/
│   │   └── db.py
│   │
│   ├── routes/
│   │   ├── auth.py
│   │   ├── avatar.py
│   │   ├── recruiter.py
│   │   └── resume.py
│   │
│   ├── services/
│   │   ├── docx_extractor.py
│   │   ├── gemini_service.py
│   │   ├── heygen_service.py
│   │   ├── pdf_extractor.py
│   │   ├── qa_service.py
│   │   └── script_generator.py
│   │
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Install the following before running the project:

- Python 3.10 or later
- Node.js and npm
- Git
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/RAJAMANI01/RECA_AI.git
cd RECA_AI
```

### 2. Backend Setup

Open a terminal in the project root.

Navigate to the backend:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the environment on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

Add your Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder with your own API key. Never upload your actual `.env` file to GitHub.

### 4. Run the Backend

From the backend directory, execute:

```bash
python -m uvicorn main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

Swagger API documentation:

```text
http://127.0.0.1:8000/docs
```

### 5. Frontend Setup

Open a second terminal and navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 🔗 Frontend and Backend Integration

The React frontend communicates with the FastAPI backend through Axios.

The backend provides REST API endpoints for:

| Feature | Endpoint |
|---|---|
| User Registration | `POST /auth/register` |
| User Login | `POST /auth/login` |
| Resume Upload | `POST /upload-resume` |
| Retrieve Latest Resume | `GET /resume/latest` |
| Retrieve Avatar Preferences | `GET /avatar/preferences/{user_id}` |
| Generate Avatar Script | `POST /avatar/generate-script/{resume_id}` |
| Save Edited Script | `POST /avatar/save-script/{user_id}` |
| Career Twin | `POST /career-twin/{resume_id}` |
| Job Matching | `POST /job-match/{resume_id}` |

## 🧠 AI and Data Accuracy

RECA_AI is designed to generate responses based on the information available in the uploaded resume.

The AI features are instructed to:
- Avoid inventing qualifications or professional experience.
- Use resume information as the source of candidate claims.
- Provide supporting evidence where applicable.
- Indicate when information is insufficient.
- Distinguish between demonstrated skills and missing resume evidence.

## 🔮 Future Enhancements

- Realistic AI avatar video generation.
- Voice narration and multilingual speech generation.
- Enhanced recruiter interaction features.
- Secure authentication and user-specific authorization.
- Advanced resume visualization.
- Improved public profile and sharing capabilities.

*Real avatar video and voice generation are planned for a future development phase.*

## 🔐 Security Notes

This project is currently an MVP.

Before production deployment, additional security work is required, including:
- Token-based authentication.
- Authorization and user ownership checks for API endpoints.
- Private-by-default resume storage.
- Secure public profile sharing.
- Production-grade environment and secret management.

## 👥 Contributors

Developed collaboratively by a two-member project team.
RAJAMANI S
MADHUMITHA M M 
