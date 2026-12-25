"""Skyfield ephemeris loader and timescale singleton (NASA JPL DE440s)."""

from __future__ import annotations

from functools import lru_cache
from pathlib import Path
from skyfield.api import Loader, Timescale
from app.core.config import settings


def get_ephemeris_path() -> Path:
    settings.ephemeris_dir.mkdir(parents=True, exist_ok=True)
    return settings.ephemeris_dir / settings.ephemeris_file


@lru_cache(maxsize=1)
def get_loader() -> Loader:
    settings.ephemeris_dir.mkdir(parents=True, exist_ok=True)
    return Loader(str(settings.ephemeris_dir))


@lru_cache(maxsize=1)
def get_timescale() -> Timescale:
    loader = get_loader()
    return loader.timescale()


@lru_cache(maxsize=1)
def get_ephemeris():
    """Load DE440s kernel (downloads once into ephemeris_dir if missing)."""
    loader = get_loader()
    return loader(settings.ephemeris_file)


def get_ephemeris_status() -> dict[str, str | bool]:
    path = get_ephemeris_path()
    return {
        "ephemeris_file": settings.ephemeris_file,
        "present_on_disk": path.exists(),
        "path": str(path),
        "version": "NASA JPL DE440s (1849–2150 CE)",
    }
