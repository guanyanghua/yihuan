from fastapi import APIRouter

from app.api.routes import anomalies, auth, health

api_router = APIRouter()
api_router.include_router(health.router, tags=["Health"])
api_router.include_router(auth.router, prefix="/auth", tags=["Auth"])
api_router.include_router(anomalies.router, prefix="/anomalies", tags=["Anomalies"])
