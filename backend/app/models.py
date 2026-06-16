"""Model ORM del dinosaure.

Els camps compartits entre idiomes són columnes; el contingut localitzat
(etymology, period, epoch, location, description, facts) es desa tal qual en una
columna JSONB amb la mateixa forma que espera el frontend: { en: {...}, ca: {...}, es: {...} }.
"""

from sqlalchemy import Float, Integer, String
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column

from .database import Base


class Dinosaur(Base):
    __tablename__ = "dinosaurs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    slug: Mapped[str] = mapped_column(String, unique=True, index=True, nullable=False)
    name: Mapped[str] = mapped_column(String, nullable=False)
    species: Mapped[str] = mapped_column(String, nullable=False)
    taxonomy: Mapped[str] = mapped_column(String, nullable=False)
    diet: Mapped[str] = mapped_column(String, nullable=False)
    length: Mapped[float] = mapped_column(Float, nullable=False)
    height: Mapped[float] = mapped_column(Float, nullable=False)
    weight: Mapped[float] = mapped_column(Float, nullable=False)
    speed: Mapped[float] = mapped_column(Float, nullable=False)
    emoji: Mapped[str] = mapped_column(String, nullable=False)
    color: Mapped[str] = mapped_column(String, nullable=False)
    i18n: Mapped[dict] = mapped_column(JSONB, nullable=False)
