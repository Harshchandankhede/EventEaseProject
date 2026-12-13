class Settings:
    """Application settings loaded from environment variables."""
    
    database_url: str = "sqlite:///./eventease.db"
    secret_key: str = "super-secret-dev-key-change-in-production"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    salt_rounds: int = 13

    class Config:
        # Support both dotenv and environment variables
        pass


settings = Settings()