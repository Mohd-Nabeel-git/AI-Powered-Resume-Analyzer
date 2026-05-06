# AI Resume Analyzer

<div align="center">

### Smart ATS Analysis for Freshers and Job Seekers

![Status](https://img.shields.io/badge/Status-Production%20Ready-22c55e?style=for-the-badge&logo=vercel&logoColor=white)
![MERN](https://img.shields.io/badge/Stack-MERN-111827?style=for-the-badge&logo=mongodb&logoColor=47A248)
![Gemini](https://img.shields.io/badge/AI-Gemini%202.5%20Flash-1d4ed8?style=for-the-badge&logo=google-gemini&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)

![React](https://img.shields.io/badge/React-18-0ea5e9?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-2563eb?style=flat-square&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-16a34a?style=flat-square&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-15803d?style=flat-square&logo=mongodb&logoColor=white)

</div>

---

## 🚀 Overview

AI Resume Analyzer is a full-stack MERN app that reviews resumes using Google Gemini and generates ATS-style feedback in seconds.

It helps users quickly understand:
- ✅ ATS compatibility score
- ✅ Strengths and weaknesses
- ✅ Skills found vs. missing skills
- ✅ Practical suggestions to improve interview chances

It also includes secure auth, history tracking, and downloadable PDF reports.

---

## ✨ Feature Highlights

- 🔐 JWT auth (register, login, protected routes)
- 🤖 Gemini-powered resume intelligence
- 📄 Upload PDF or paste raw resume text
- 📊 Detailed scoring (overall, ATS, skills, education, experience)
- 🧠 Insight sections: strengths, weaknesses, suggestions
- 🧩 Skill gap analysis by target role
- 🕘 Saved analysis history for each user
- 🗑️ View, reopen, and delete old analyses
- 📥 One-click PDF report export
- 🧷 Clean UI with toasts and empty states

---

## 🛠️ Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Router
- React Dropzone
- jsPDF

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcryptjs
- Multer + pdfjs-dist
- node-fetch
- Google Gemini API

---

## 🧭 Project Structure

```text
AI-Resume-Analyzer/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
└── client/
    ├── public/
    └── src/
        ├── components/
        ├── hooks/
        ├── lib/
        └── pages/
```

---

## ⚙️ How It Works

1. User signs up or logs in.
2. User uploads a PDF or pastes resume text.
3. Backend extracts text from PDF (if uploaded).
4. Resume text is sent to Gemini with strict JSON output instructions.
5. Parsed analysis is stored in MongoDB.
6. Dashboard displays latest result plus full history.
7. User can re-open, delete, or export report as PDF.

---

## 🔌 API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login

### Resume
- POST /api/resume/analyze
- GET /api/resume/history
- GET /api/resume/:id
- DELETE /api/resume/:id

Protected routes require:

```http
Authorization: Bearer <token>
```

---

## 🔐 Environment Variables

### Backend .env

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
AI_API_KEY=your_google_gemini_api_key
AI_TIMEOUT_MS=45000
AI_MAX_RESUME_CHARS=12000
```

Notes:
- AI_API_KEY is required for real Gemini analysis.
- If the key is missing, fallback mock analysis is returned.
- AI_TIMEOUT_MS and AI_MAX_RESUME_CHARS help stabilize calls under load.

### Frontend .env

```env
VITE_API_URL=http://localhost:5000
```

If VITE_API_URL is not set, frontend defaults to http://localhost:5000.

---

## 🧪 Local Setup

### 1) Backend

```bash
cd backend
npm install
npm start
```

### 2) Frontend

```bash
cd client
npm install
npm run dev
```

Frontend usually runs on http://localhost:5173.

---

## 🏗️ Build and Test

### Frontend Build

```bash
cd client
npm run build
```

### Frontend Test

```bash
cd client
npm test
```

---

## ✅ Current Capabilities

- Working auth flow and protected dashboard
- Gemini analysis pipeline with retries/fallback
- Resume history (view + delete)
- Report download in PDF format
- Responsive UI for day-to-day usage

---

## 👨‍💻 Author

**Mohd Nabeel**

If this project helped you, drop a ⭐ on the repo.