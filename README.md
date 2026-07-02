# Yihuan Full Stack Admin

This is a learning full-stack skeleton for a supernatural urban game admin system.

## Structure

```text
yihuan
├─ backend   FastAPI + SQLAlchemy + MySQL
└─ frontend  React + Vite
```

## Backend

```powershell
cd E:\config\demo\yihuan\backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
python -m uvicorn app.main:app --reload --port 8000
```

## Frontend

```powershell
cd E:\config\demo\yihuan\frontend
npm install
npm run dev
```

## API

```text
GET    /api/health
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me
GET    /api/anomalies
GET    /api/anomalies/{id}
POST   /api/anomalies
PUT    /api/anomalies/{id}
DELETE /api/anomalies/{id}
```

Official learning-only assets can be placed in:

```text
frontend/src/assets/official
```
