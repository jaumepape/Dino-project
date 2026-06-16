"""Configuració de l'aplicació, llegida de variables d'entorn (o d'un fitxer .env)."""

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    # Cadena de connexió a PostgreSQL.
    # Format: postgresql+psycopg://<usuari>:<contrasenya>@<host>:<port>/<base_de_dades>
    database_url: str = "postgresql+psycopg://dino:dino@localhost:5432/dinosaures"

    # Orígens permesos per CORS (separats per comes). El servidor de Vite és el primer per defecte.
    cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    # Si és cert, carrega les dades de seed_data.json a l'arrencada quan la taula és buida.
    seed_on_startup: bool = True

    @property
    def cors_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


settings = Settings()
