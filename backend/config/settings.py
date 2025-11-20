"""
Configuración global de la aplicación
"""
import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    """Configuración de la aplicación"""
    
    # Base de datos
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./ropafy.db")
    
    # Seguridad
    SECRET_KEY: str = os.getenv("SECRET_KEY", "ropafy_secret_key_2025")
    ALGORITHM: str = os.getenv("ALGORITHM", "HS256")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "1440"))
    
    # Servidor
    API_HOST: str = os.getenv("API_HOST", "0.0.0.0")
    API_PORT: int = int(os.getenv("API_PORT", "8000"))
    DEBUG: bool = os.getenv("DEBUG", "True").lower() == "true"
    
    # CORS
    ALLOWED_ORIGINS: list = os.getenv(
        "ALLOWED_ORIGINS", 
        "http://localhost:5173,http://localhost:3000,http://localhost:3001"
    ).split(",")
    
    # Info API
    API_TITLE: str = "Ropafy API"
    API_DESCRIPTION: str = "API REST para plataforma de venta de ropa en línea"
    API_VERSION: str = "1.0.0"

settings = Settings()
