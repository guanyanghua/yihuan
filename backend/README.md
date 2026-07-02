# Yihuan Admin Backend

FastAPI backend skeleton for a supernatural urban game admin system.

## Start

```powershell
cd E:\config\demo\yihuan\backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
python -m uvicorn app.main:app --reload --port 8000
```

API docs:

```text
http://127.0.0.1:8000/docs
```
