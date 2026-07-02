from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Yihuan Admin API"
    app_env: str = "development"
    debug: bool = True
    database_url: str = "mysql+pymysql://root:123456@127.0.0.1:3306/yihuan_db"
    secret_key: str = "change-me-in-production"
    token_expire_minutes: int = 120
    cors_origins: str = "http://127.0.0.1:5173,http://localhost:5173"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


settings = Settings()
