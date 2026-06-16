"""Punt d'entrada de l'API FastAPI de dinosaures."""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .database import Base, engine
from .routers import dinosaurs
from .seed import seed


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Crea les taules (si no existeixen) i carrega dades inicials quan la taula és buida.
    Base.metadata.create_all(bind=engine)
    if settings.seed_on_startup:
        try:
            seed(force=False)
        except Exception as exc:  # no impedeixis l'arrencada si el seed falla
            print(f"Avís: no s'ha pogut carregar el seed inicial: {exc}")
    yield


app = FastAPI(
    title="API de dinosaures · Facts.app",
    description="Backend per gestionar l'enciclopèdia de dinosaures.",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(dinosaurs.router)


@app.get("/health", tags=["meta"])
def health():
    return {"status": "ok"}
