from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    app_name: str = "portfolio-intelligence-platform"
    database_url: str
    openai_api_key: str
    openai_model: str = "gpt-5.4"
    environment: str = "development"

    model_config = SettingsConfigDict(
            env_file=".env",
            env_file_encoding="utf-8",
            extra="ignore",
            case_sensitive=False
            )

settings = Settings()
