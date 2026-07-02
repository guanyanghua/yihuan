from sqlalchemy.orm import Session

from app.crud import anomaly_crud
from app.models.anomaly import Anomaly
from app.schemas.anomaly import AnomalyCreate, AnomalyUpdate


def list_anomalies(db: Session) -> list[Anomaly]:
    return anomaly_crud.get_many(db)


def get_anomaly(db: Session, anomaly_id: int) -> Anomaly | None:
    return anomaly_crud.get_by_id(db, anomaly_id)


def create_anomaly(db: Session, payload: AnomalyCreate) -> Anomaly:
    return anomaly_crud.create(db, payload)


def update_anomaly(db: Session, anomaly_id: int, payload: AnomalyUpdate) -> Anomaly | None:
    return anomaly_crud.update(db, anomaly_id, payload)


def delete_anomaly(db: Session, anomaly_id: int) -> bool:
    return anomaly_crud.delete(db, anomaly_id)
