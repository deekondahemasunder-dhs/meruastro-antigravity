"""Historical IANA timezone resolution using Python standard library `zoneinfo`.

Validates:
- Valid IANA timezone identifiers (backed by `tzdata` on Windows).
- Ambiguous local times (DST fall-back overlaps where fold=0 and fold=1 differ in UTC offset).
- Nonexistent local times (DST spring-forward gaps where round-trip local time shifts).
- Exact, approximate, and unknown birth times (never silently substitutes noon/midnight).
"""

from __future__ import annotations

from datetime import datetime, date, timezone
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError
from typing import Optional


def parse_birth_date(raw: str) -> date:
    """Parse YYYY-MM-DD or DD/MM/YYYY into a validated date object."""
    text = raw.strip()
    if "-" in text:
        parts = text.split("-")
        if len(parts) != 3:
            raise ValueError("Invalid date format. Expected YYYY-MM-DD or DD/MM/YYYY.")
        year, month, day = int(parts[0]), int(parts[1]), int(parts[2])
    elif "/" in text:
        parts = text.split("/")
        if len(parts) != 3:
            raise ValueError("Invalid date format. Expected YYYY-MM-DD or DD/MM/YYYY.")
        day, month, year = int(parts[0]), int(parts[1]), int(parts[2])
    else:
        raise ValueError("Invalid date format. Expected YYYY-MM-DD or DD/MM/YYYY.")

    parsed = date(year, month, day)
    if parsed.year < 1900:
        raise ValueError("Unsupported historical year. Supported range begins at 1900.")
    today_utc = datetime.now(timezone.utc).date()
    if parsed > today_utc:
        raise ValueError("Birth date cannot be in the future.")
    return parsed


def parse_birth_time(raw: str) -> tuple[int, int, int]:
    """Parse 24-hour HH:MM or HH:MM:SS local time string."""
    parts = raw.strip().split(":")
    if len(parts) not in (2, 3):
        raise ValueError("Invalid birth time format. Expected HH:MM (24-hour).")
    hour = int(parts[0])
    minute = int(parts[1])
    second = int(parts[2]) if len(parts) == 3 else 0
    if not (0 <= hour <= 23 and 0 <= minute <= 59 and 0 <= second <= 59):
        raise ValueError("Birth time hour must be 0–23, minute 0–59, second 0–59.")
    return hour, minute, second


def _format_utc_offset(offset_seconds: int) -> str:
    sign = "+" if offset_seconds >= 0 else "-"
    abs_sec = abs(offset_seconds)
    hh = abs_sec // 3600
    mm = (abs_sec % 3600) // 60
    return f"UTC{sign}{hh:02d}:{mm:02d}"


def resolve_local_to_utc(
    birth_date_str: str,
    birth_time_str: Optional[str],
    time_accuracy: str,
    tz_id: str,
) -> dict:
    """Resolve historical local birth date/time + IANA timezone to exact UTC datetime."""
    try:
        tz = ZoneInfo(tz_id)
    except ZoneInfoNotFoundError as exc:
        raise ValueError(f"Unknown IANA timezone identifier: {tz_id!r}") from exc

    bdate = parse_birth_date(birth_date_str)

    if time_accuracy == "unknown":
        # Anchor astronomical snapshot for reference date-level Moon/Panchanga preview ONLY
        # at 12:00 UTC without claiming it is the user's birth time.
        ref_utc = datetime(bdate.year, bdate.month, bdate.day, 12, 0, 0, tzinfo=timezone.utc)
        local_ref = ref_utc.astimezone(tz)
        off_sec = int(local_ref.utcoffset().total_seconds()) if local_ref.utcoffset() else 0
        is_dst = bool(local_ref.dst())
        return {
            "birth_date": bdate,
            "local_dt": local_ref,
            "utc_dt": ref_utc,
            "timezone_info": {
                "timezone_id": tz_id,
                "local_datetime_iso": None,
                "utc_datetime_iso": ref_utc.isoformat(),
                "utc_offset_formatted": _format_utc_offset(off_sec),
                "utc_offset_seconds": off_sec,
                "is_dst": is_dst,
                "is_ambiguous": False,
                "is_nonexistent": False,
                "time_accuracy": "unknown",
                "note": (
                    "Birth time was marked unknown. No local birth time was substituted. "
                    "Time-dependent calculations (Lagna, house cusps, D1/D9 ascendant) are withheld."
                ),
            },
        }

    if not birth_time_str:
        raise ValueError(
            "Birth time is required when birth_time_accuracy is 'exact' or 'approximate'."
        )

    hour, minute, second = parse_birth_time(birth_time_str)
    naive = datetime(bdate.year, bdate.month, bdate.day, hour, minute, second)

    # Check both fold=0 and fold=1 for DST ambiguity / nonexistence
    dt0 = naive.replace(tzinfo=tz, fold=0)
    dt1 = naive.replace(tzinfo=tz, fold=1)

    utc0 = dt0.astimezone(timezone.utc)
    utc1 = dt1.astimezone(timezone.utc)

    # Round-trip check detects nonexistent local times (spring-forward gaps)
    round_trip = utc0.astimezone(tz).replace(tzinfo=None)
    is_nonexistent = round_trip != naive
    if is_nonexistent:
        raise ValueError(
            f"The local time {naive.isoformat()} does not exist in timezone {tz_id} "
            "(Daylight Saving Time spring-forward gap)."
        )

    is_ambiguous = utc0 != utc1
    chosen = dt0  # Standard deterministic first occurrence if ambiguous, flagged honestly
    chosen_utc = utc0
    off_sec = int(chosen.utcoffset().total_seconds()) if chosen.utcoffset() else 0
    is_dst = bool(chosen.dst())

    note = f"Historical offset resolved via IANA tzdata ({tz_id})."
    if is_ambiguous:
        note = (
            f"Ambiguous local time detected in {tz_id} (DST fall-back overlap). "
            "Using first occurrence (fold=0); verify exact UTC offset if known."
        )
    elif time_accuracy == "approximate":
        note = (
            f"Historical offset resolved via IANA tzdata ({tz_id}). "
            "Birth time marked approximate; Lagna and divisional chart cusps may shift near sign boundaries."
        )

    return {
        "birth_date": bdate,
        "local_dt": chosen,
        "utc_dt": chosen_utc,
        "timezone_info": {
            "timezone_id": tz_id,
            "local_datetime_iso": chosen.isoformat(),
            "utc_datetime_iso": chosen_utc.isoformat(),
            "utc_offset_formatted": _format_utc_offset(off_sec),
            "utc_offset_seconds": off_sec,
            "is_dst": is_dst,
            "is_ambiguous": is_ambiguous,
            "is_nonexistent": False,
            "time_accuracy": time_accuracy,
            "note": note,
        },
    }
