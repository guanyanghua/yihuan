from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_admin, get_db
from app.models.admin_user import AdminUser
from app.schemas.anomaly import AnomalyCreate, AnomalyOut, AnomalyUpdate
from app.services import anomaly_service

router = APIRouter()


@router.get("", response_model=list[AnomalyOut])
def list_anomalies(
    db: Session = Depends(get_db),
    current_admin: AdminUser = Depends(get_current_admin),
) -> list[AnomalyOut]:
    return anomaly_service.list_anomalies(db)


@router.get("/{anomaly_id}", response_model=AnomalyOut)
def get_anomaly(
    anomaly_id: int,
    db: Session = Depends(get_db),
    current_admin: AdminUser = Depends(get_current_admin),
) -> AnomalyOut:
    anomaly = anomaly_service.get_anomaly(db, anomaly_id)
    if anomaly is None:
        raise HTTPException(status_code=404, detail="Anomaly not found")
    return anomaly


@router.post("", response_model=AnomalyOut, status_code=status.HTTP_201_CREATED)
def create_anomaly(
    payload: AnomalyCreate,
    db: Session = Depends(get_db),
    current_admin: AdminUser = Depends(get_current_admin),
) -> AnomalyOut:
    return anomaly_service.create_anomaly(db, payload)


@router.put("/{anomaly_id}", response_model=AnomalyOut)
def update_anomaly(
    anomaly_id: int,
    payload: AnomalyUpdate,
    db: Session = Depends(get_db),
    current_admin: AdminUser = Depends(get_current_admin),
) -> AnomalyOut:
    anomaly = anomaly_service.update_anomaly(db, anomaly_id, payload)
    if anomaly is None:
        raise HTTPException(status_code=404, detail="Anomaly not found")
    return anomaly


@router.delete("/{anomaly_id}")
def delete_anomaly(
    anomaly_id: int,
    db: Session = Depends(get_db),
    current_admin: AdminUser = Depends(get_current_admin),
) -> dict[str, str]:
    deleted = anomaly_service.delete_anomaly(db, anomaly_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Anomaly not found")
    return {"message": "Deleted"}
