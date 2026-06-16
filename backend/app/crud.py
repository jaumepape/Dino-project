"""Operacions de lectura/escriptura sobre la taula de dinosaures."""

from sqlalchemy import select
from sqlalchemy.orm import Session

from . import models, schemas


def list_dinosaurs(db: Session) -> list[models.Dinosaur]:
    return list(db.scalars(select(models.Dinosaur).order_by(models.Dinosaur.name)).all())


def get_dinosaur(db: Session, slug: str) -> models.Dinosaur | None:
    return db.scalar(select(models.Dinosaur).where(models.Dinosaur.slug == slug))


def create_dinosaur(db: Session, data: schemas.DinosaurCreate) -> models.Dinosaur:
    dino = models.Dinosaur(**_dump(data))
    db.add(dino)
    db.commit()
    db.refresh(dino)
    return dino


def update_dinosaur(
    db: Session, dino: models.Dinosaur, data: schemas.DinosaurUpdate
) -> models.Dinosaur:
    for key, value in _dump(data, exclude_unset=True).items():
        setattr(dino, key, value)
    db.commit()
    db.refresh(dino)
    return dino


def delete_dinosaur(db: Session, dino: models.Dinosaur) -> None:
    db.delete(dino)
    db.commit()


def _dump(data: schemas.BaseModel, exclude_unset: bool = False) -> dict:
    """Converteix l'esquema a dict aplanant els objectes LocalizedContent dins d'i18n
    a diccionaris simples (JSON) abans de desar-los a la columna JSONB."""
    return data.model_dump(mode="json", exclude_unset=exclude_unset)
