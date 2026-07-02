from pydantic import BaseModel, Field


class AnomalyBase(BaseModel):
    code: str = Field(min_length=1, max_length=30)
    title: str = Field(min_length=1, max_length=80)
    city_zone: str = Field(min_length=1, max_length=80)
    danger_level: str = Field(default="B", min_length=1, max_length=20)
    status: str = Field(default="tracking", min_length=1, max_length=20)
    description: str | None = None


class AnomalyCreate(AnomalyBase):
    pass


class AnomalyUpdate(BaseModel):
    code: str | None = Field(default=None, min_length=1, max_length=30)
    title: str | None = Field(default=None, min_length=1, max_length=80)
    city_zone: str | None = Field(default=None, min_length=1, max_length=80)
    danger_level: str | None = Field(default=None, min_length=1, max_length=20)
    status: str | None = Field(default=None, min_length=1, max_length=20)
    description: str | None = None


class AnomalyOut(AnomalyBase):
    id: int

    model_config = {"from_attributes": True}
