from pydantic import BaseSettings, Field


class Settings(BaseSettings):
    database_url: str = Field(
        default="postgresql://postgres:postgres@localhost:5432/eventease",
        alias="DATABASE_URL",
    )
    secret_key: str = Field(
        default="super-secret-dev-key-change-in-production",
        alias="SECRET_KEY",
    )
    algorithm: str = Field(default="HS256", alias="ALGORITHM")
    access_token_expire_minutes: int = Field(
        default=30, alias="ACCESS_TOKEN_EXPIRE_MINUTES"
    )
    salt_rounds: int = Field(default=13, alias="SALT_ROUNDS")

    class Config:
        env_file = ".env"


settings = Settings()