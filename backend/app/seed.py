"""Carrega les dades inicials de dinosaures a PostgreSQL des de seed_data.json.

Ús:
    python -m app.seed          # carrega les dades si la taula és buida
    python -m app.seed --force  # esborra i torna a carregar totes les dades
"""

import json
import sys
from pathlib import Path

from sqlalchemy import select

from .database import Base, SessionLocal, engine
from .models import Dinosaur

SEED_FILE = Path(__file__).resolve().parent.parent / "seed_data.json"


def load_seed_records() -> list[dict]:
    with SEED_FILE.open(encoding="utf-8") as f:
        return json.load(f)


def seed(force: bool = False) -> int:
    """Crea les taules i carrega les dades. Retorna el nombre de registres inserits."""
    Base.metadata.create_all(bind=engine)

    with SessionLocal() as db:
        existing = db.scalars(select(Dinosaur)).all()
        if existing and not force:
            print(f"La taula ja conté {len(existing)} dinosaures; res a fer (usa --force per recarregar).")
            return 0
        if force:
            for row in existing:
                db.delete(row)
            db.commit()

        records = load_seed_records()
        db.add_all(Dinosaur(**record) for record in records)
        db.commit()
        print(f"Inserits {len(records)} dinosaures a la base de dades.")
        return len(records)


if __name__ == "__main__":
    seed(force="--force" in sys.argv)
