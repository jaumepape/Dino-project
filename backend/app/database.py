"""Motor de SQLAlchemy i sessió de base de dades."""

from collections.abc import Generator

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from .config import settings

engine = create_engine(settings.database_url, pool_pre_ping=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


class Base(DeclarativeBase):
    pass


def get_db() -> Generator[Session, None, None]:
    """Dependència de FastAPI: obre una sessió per petició i la tanca al final."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
