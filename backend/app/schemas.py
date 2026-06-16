"""Esquemes Pydantic (validació d'entrada i serialització de sortida).

La forma de sortida coincideix exactament amb la que consumeix el frontend de React.
"""

from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

Diet = Literal["carnivore", "herbivore", "omnivore"]


class LocalizedContent(BaseModel):
    etymology: str
    period: str
    epoch: str
    location: str
    description: str
    facts: list[str]


class DinosaurBase(BaseModel):
    slug: str = Field(pattern=r"^[a-z0-9-]+$")
    name: str
    species: str
    taxonomy: str
    diet: Diet
    length: float
    height: float
    weight: float
    speed: float
    emoji: str
    color: str
    # Mapa d'idioma -> contingut localitzat. Es valida que cada entrada tingui la forma correcta.
    i18n: dict[str, LocalizedContent]


class DinosaurCreate(DinosaurBase):
    pass


class DinosaurUpdate(BaseModel):
    """Tots els camps opcionals: permet actualitzacions parcials (PATCH/PUT)."""

    name: str | None = None
    species: str | None = None
    taxonomy: str | None = None
    diet: Diet | None = None
    length: float | None = None
    height: float | None = None
    weight: float | None = None
    speed: float | None = None
    emoji: str | None = None
    color: str | None = None
    i18n: dict[str, LocalizedContent] | None = None


class DinosaurOut(DinosaurBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
