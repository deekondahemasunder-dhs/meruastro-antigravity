"""Pydantic schemas for birthplace search and timezone resolution."""

from __future__ import annotations

from typing import Optional
from pydantic import BaseModel, Field


class LocationResult(BaseModel):
    id: str = Field(..., description="Unique stable location identifier")
    name: str
    district: str
    state: str
    country: str
    country_code: str
    latitude: float = Field(..., ge=-90.0, le=90.0)
    longitude: float = Field(..., ge=-180.0, le=180.0)
    timezone: str = Field(..., description="IANA timezone identifier")
    alternate_names: list[str] = Field(default_factory=list)
    regional_names: dict[str, str] = Field(default_factory=dict)
    source: str = Field(..., description="Dataset attribution source")
    precision: str = Field(
        default="city_center",
        description="city_center | town_center | approximate_district",
    )
    approximate_warning: Optional[str] = None


class LocationSearchResponse(BaseModel):
    query: str
    country_code: Optional[str] = None
    total: int
    results: list[LocationResult]
    attribution: str
    dataset_note: str
