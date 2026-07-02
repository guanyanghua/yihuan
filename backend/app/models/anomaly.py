from sqlalchemy import Column, Integer, String, Text

from app.db.base import Base


class Anomaly(Base):
    __tablename__ = "anomalies"

    id = Column(Integer, primary_key=True, index=True)
    code = Column(String(30), unique=True, index=True, nullable=False)
    title = Column(String(80), nullable=False)
    city_zone = Column(String(80), nullable=False)
    danger_level = Column(String(20), nullable=False, default="B")
    status = Column(String(20), nullable=False, default="tracking")
    description = Column(Text, nullable=True)
