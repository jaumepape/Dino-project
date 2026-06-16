"""Endpoints REST per gestionar dinosaures."""

from fastapi import APIRouter, Depends, HTTPException, Response, status
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from .. import crud, schemas
from ..database import get_db

router = APIRouter(prefix="/api/dinosaurs", tags=["dinosaurs"])


@router.get("", response_model=list[schemas.DinosaurOut])
def list_dinosaurs(db: Session = Depends(get_db)):
    return crud.list_dinosaurs(db)


@router.get("/{slug}", response_model=schemas.DinosaurOut)
def get_dinosaur(slug: str, db: Session = Depends(get_db)):
    dino = crud.get_dinosaur(db, slug)
    if dino is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Dinosaure no trobat")
    return dino


@router.post("", response_model=schemas.DinosaurOut, status_code=status.HTTP_201_CREATED)
def create_dinosaur(data: schemas.DinosaurCreate, db: Session = Depends(get_db)):
    if crud.get_dinosaur(db, data.slug) is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Ja existeix un dinosaure amb el slug «{data.slug}»",
        )
    try:
        return crud.create_dinosaur(db, data)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Conflicte de dades")


@router.put("/{slug}", response_model=schemas.DinosaurOut)
def update_dinosaur(slug: str, data: schemas.DinosaurUpdate, db: Session = Depends(get_db)):
    dino = crud.get_dinosaur(db, slug)
    if dino is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Dinosaure no trobat")
    return crud.update_dinosaur(db, dino, data)


@router.delete("/{slug}", status_code=status.HTTP_204_NO_CONTENT)
def delete_dinosaur(slug: str, db: Session = Depends(get_db)):
    dino = crud.get_dinosaur(db, slug)
    if dino is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Dinosaure no trobat")
    crud.delete_dinosaur(db, dino)
    return Response(status_code=status.HTTP_204_NO_CONTENT)
