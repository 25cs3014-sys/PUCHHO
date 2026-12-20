# PUCHHO AI — Starter Project

A beginner-friendly React + FastAPI starter for a Socratic AI study buddy.

## Requirements
- Python 3.10+
- Node.js 20+ (LTS recommended)
- A Google Gemini API key from https://aistudio.google.com/

## 1. Configure the backend

Open a terminal in the `backend` folder:

```bash
python -m venv .venv
```

Activate it:

Windows PowerShell:
```powershell
.venv\Scripts\Activate.ps1
```

macOS/Linux:
```bash
source .venv/bin/activate
```

Install packages:
```bash
pip install -r requirements.txt
```

Copy `.env.example` to `.env` and add your Gemini API key:
```env
GEMINI_API_KEY=your_real_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```

Never share `.env` or commit it to GitHub.

Start the backend:
```bash
uvicorn main:app --reload
```

Backend address: http://127.0.0.1:8000  
API health check: http://127.0.0.1:8000/health  
Interactive API docs: http://127.0.0.1:8000/docs

## 2. Start the frontend

Open a second terminal in the `frontend` folder:

```bash
npm install
npm run dev
```

Open the local URL Vite prints, usually http://localhost:5173.

## 3. Test it

Choose a class, subject and language. Ask a question such as:
"Why do plants need sunlight?"

PUCHHO should guide the student with a question instead of immediately giving a textbook answer.

## Project structure

```text
puchho-starter/
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── .env.example
│   └── .gitignore
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       └── style.css
└── README.md
```

## Important MVP limitations

- This is a local development starter, not a production-ready service.
- Chat history is kept in the browser's current page state; it is not saved to a database.
- Authentication, parental consent, moderation, rate limiting, analytics and persistent student progress are not implemented yet.
- Before serving children publicly, add appropriate privacy, security, safety and parental-consent safeguards.
- Gemini API availability, model names, quotas and pricing depend on your Google AI Studio account and current Google policies.

The starter defaults to `gemini-3.8-flash` based on the current Google Gen AI SDK documentation. If that model is not available to your API project, set `GEMINI_MODEL` in `backend/.env` to a model currently listed for your account.
