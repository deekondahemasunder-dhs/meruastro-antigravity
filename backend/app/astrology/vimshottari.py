"""Source-documented Vimshottari Mahadasha & Antardasha engine.

Classical sequence & durations (Brihat Parashara Hora Shastra, Ch. 46):
  Ketu (7y) -> Venus (20y) -> Sun (6y) -> Moon (10y) -> Mars (7y)
  -> Rahu (18y) -> Jupiter (16y) -> Saturn (19y) -> Mercury (17y)
  Total cycle = 120 years.

Year-length convention:
  Default = 365.2425 days/year (mean Gregorian tropical year, matching standard
  modern Indian computer Panchanga conventions). Configurable via
  settings.vimshottari_year_days (e.g. 365.25 Julian year or 360 Savana year).
"""

from __future__ import annotations

from datetime import datetime, timedelta, timezone
from app.astrology.nakshatra import get_nakshatra_from_longitude


VIMSHOTTARI_ORDER: list[tuple[str, str, float]] = [
    ("Ketu", "Ketu", 7.0),
    ("Venus", "Shukra", 20.0),
    ("Sun", "Surya", 6.0),
    ("Moon", "Chandra", 10.0),
    ("Mars", "Mangala", 7.0),
    ("Rahu", "Rahu", 18.0),
    ("Jupiter", "Guru", 16.0),
    ("Saturn", "Shani", 19.0),
    ("Mercury", "Budha", 17.0),
]

LORD_INDEX = {name: i for i, (name, _sa, _y) in enumerate(VIMSHOTTARI_ORDER)}
TOTAL_YEARS = 120.0


def _format_balance(years_float: float) -> str:
    total_days = years_float * 365.2425
    years = int(total_days // 365.2425)
    rem_days = total_days - (years * 365.2425)
    months = int(rem_days // 30.436875)
    days = int(round(rem_days - (months * 30.436875)))
    if days >= 30:
        days -= 30
        months += 1
    if months >= 12:
        months -= 12
        years += 1
    return f"{years}y {months}m {days}d"


def calculate_vimshottari_dasha(
    birth_utc: datetime,
    moon_sidereal_deg: float,
    reference_utc: datetime | None = None,
    year_length_days: float = 365.2425,
    planet_translator=None,
) -> dict:
    """Calculate birth Dasha balance, full 9 Mahadasha cycle, and Antardashas."""
    if birth_utc.tzinfo is None:
        birth_utc = birth_utc.replace(tzinfo=timezone.utc)
    if reference_utc is None:
        reference_utc = datetime.now(timezone.utc)
    elif reference_utc.tzinfo is None:
        reference_utc = reference_utc.replace(tzinfo=timezone.utc)

    translate = planet_translator if planet_translator else (lambda x: x)

    nak = get_nakshatra_from_longitude(moon_sidereal_deg)
    birth_lord = str(nak["lord"])
    fraction_elapsed = float(nak["fraction_elapsed"])
    fraction_remaining = float(nak["fraction_remaining"])

    start_idx = LORD_INDEX[birth_lord]
    first_planet, first_sanskrit, first_total_years = VIMSHOTTARI_ORDER[start_idx]
    balance_years = first_total_years * fraction_remaining

    # Virtual start of the birth Mahadasha before birth (used to compute exact Antardasha boundaries)
    virtual_maha_start = birth_utc - timedelta(
        days=first_total_years * fraction_elapsed * year_length_days
    )

    periods: list[dict] = []
    cursor_utc = birth_utc
    current_maha: str | None = None
    current_antar: str | None = None

    for offset in range(9):
        idx = (start_idx + offset) % 9
        planet, sanskrit, full_years = VIMSHOTTARI_ORDER[idx]

        if offset == 0:
            maha_nominal_start = virtual_maha_start
            maha_display_start = birth_utc
            maha_duration_years = balance_years
        else:
            maha_nominal_start = cursor_utc
            maha_display_start = cursor_utc
            maha_duration_years = full_years

        maha_end = maha_display_start + timedelta(days=maha_duration_years * year_length_days)
        is_current_maha = maha_display_start <= reference_utc < maha_end

        progress_pct: float | None = None
        if is_current_maha:
            current_maha = f"{planet} ({sanskrit})"
            total_span = (maha_end - maha_display_start).total_seconds()
            elapsed = (reference_utc - maha_display_start).total_seconds()
            if total_span > 0:
                progress_pct = round(min(max((elapsed / total_span) * 100.0, 0.0), 100.0), 2)

        # Calculate 9 Antardasha sub-periods within this Mahadasha
        sub_periods: list[dict] = []
        sub_cursor = maha_nominal_start
        for sub_offset in range(9):
            sub_idx = (idx + sub_offset) % 9
            sub_planet, sub_sanskrit, sub_years = VIMSHOTTARI_ORDER[sub_idx]
            antar_days = (full_years * sub_years / TOTAL_YEARS) * year_length_days
            sub_end = sub_cursor + timedelta(days=antar_days)

            # Only include sub-periods that end after birth for the first Mahadasha
            if sub_end > birth_utc:
                clamped_start = max(sub_cursor, birth_utc)
                is_cur_antar = clamped_start <= reference_utc < sub_end
                if is_cur_antar and is_current_maha:
                    current_antar = f"{planet} / {sub_planet}"
                sub_periods.append(
                    {
                        "mahadasha_planet": planet,
                        "antardasha_planet": sub_planet,
                        "label": f"{sanskrit} / {sub_sanskrit}",
                        "start_date_iso": clamped_start.strftime("%Y-%m-%d"),
                        "end_date_iso": sub_end.strftime("%Y-%m-%d"),
                        "duration_days": round((sub_end - clamped_start).total_seconds() / 86400.0, 2),
                        "is_current": is_cur_antar,
                    }
                )
            sub_cursor = sub_end

        periods.append(
            {
                "planet": planet,
                "sanskrit_name": f"{sanskrit} Mahadasha",
                "localized_name": translate(planet),
                "start_date_iso": maha_display_start.strftime("%Y-%m-%d"),
                "end_date_iso": maha_end.strftime("%Y-%m-%d"),
                "duration_years": round(maha_duration_years, 4),
                "is_current": is_current_maha,
                "progress_percent": progress_pct,
                "sub_periods": sub_periods,
            }
        )
        cursor_utc = maha_end

    return {
        "methodology": (
            f"Classical 120-year Vimshottari Dasha (BPHS Ch. 46) computed from Moon's "
            f"sidereal Nakshatra fraction remaining using {year_length_days} days/year."
        ),
        "year_length_days": year_length_days,
        "birth_nakshatra": str(nak["name"]),
        "birth_nakshatra_lord": birth_lord,
        "moon_fraction_remaining": round(fraction_remaining, 6),
        "birth_balance_years": round(balance_years, 6),
        "birth_balance_formatted": _format_balance(balance_years),
        "current_mahadasha": current_maha,
        "current_antardasha": current_antar,
        "periods": periods,
    }
