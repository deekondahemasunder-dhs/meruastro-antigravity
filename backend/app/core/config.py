"""Environment-driven application configuration."""

from __future__ import annotations

import os
from pathlib import Path
from dataclasses import dataclass, field


BACKEND_ROOT = Path(__file__).resolve().parent.parent.parent


def _parse_origins(raw: str) -> list[str]:
    return [o.strip() for o in raw.split(",") if o.strip()]


@dataclass(frozen=True)
class Settings:
    env: str = field(default_factory=lambda: os.getenv("MERU_ENV", "development"))
    allowed_origins: list[str] = field(
        default_factory=lambda: _parse_origins(
            os.getenv(
                "MERU_ALLOWED_ORIGINS",
                "http://localhost:3000,http://127.0.0.1:3000",
            )
        )
    )
    ephemeris_dir: Path = field(
        default_factory=lambda: Path(
            os.getenv("MERU_EPHEMERIS_DIR", str(BACKEND_ROOT / "ephemeris_data"))
        )
    )
    ephemeris_file: str = field(
        default_factory=lambda: os.getenv("MERU_EPHEMERIS_FILE", "de440s.bsp")
    )
    max_request_bytes: int = field(
        default_factory=lambda: int(os.getenv("MERU_MAX_REQUEST_BYTES", "65536"))
    )
    rate_limit_per_minute: int = field(
        default_factory=lambda: int(os.getenv("MERU_RATE_LIMIT_PER_MINUTE", "60"))
    )
    default_ayanamsa: str = field(
        default_factory=lambda: os.getenv("MERU_DEFAULT_AYANAMSA", "lahiri")
    )
    default_node_type: str = field(
        default_factory=lambda: os.getenv("MERU_DEFAULT_NODE_TYPE", "mean")
    )
    vimshottari_year_days: float = field(
        default_factory=lambda: float(os.getenv("MERU_VIMSHOTTARI_YEAR_DAYS", "365.2425"))
    )
    # Supported DE440s span is roughly 1849-12-26 to 2150-01-22; restrict to 1900..today for birth charts.
    min_supported_year: int = 1900


settings = Settings()
