from sqlalchemy.orm import Session

from app.models.anomaly import Anomaly
from app.schemas.anomaly import AnomalyCreate, AnomalyUpdate


def get_many(db: Session) -> list[Anomaly]:
    return db.query(Anomaly).order_by(Anomaly.id.desc()).all()


def get_by_id(db: Session, anomaly_id: int) -> Anomaly | None:
    return db.query(Anomaly).filter(Anomaly.id == anomaly_id).first()


def create(db: Session, payload: AnomalyCreate) -> Anomaly:
    anomaly = Anomaly(**payload.model_dump())
    db.add(anomaly)
    db.commit()
    db.refresh(anomaly)
    return anomaly


def update(db: Session, anomaly_id: int, payload: AnomalyUpdate) -> Anomaly | None:
    anomaly = get_by_id(db, anomaly_id)
    if anomaly is None:
        return None

    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(anomaly, key, value)

    db.commit()
    db.refresh(anomaly)
    return anomaly


def delete(db: Session, anomaly_id: int) -> bool:
    anomaly = get_by_id(db, anomaly_id)
    if anomaly is None:
        return False

    db.delete(anomaly)
    db.commit()
    return True
