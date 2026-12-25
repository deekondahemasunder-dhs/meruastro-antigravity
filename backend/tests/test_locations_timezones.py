"""Tests for birthplace search and historical IANA timezone resolution."""

from __future__ import annotations

import pytest
from app.locations.dataset import search_locations
from app.locations.timezone_resolver import resolve_local_to_utc, parse_birth_date


def test_telangana_and_ap_search_priority():
    res = search_locations("Hyderabad", country_code="IN")
    assert len(res) >= 1
    assert res[0]["name"] == "Hyderabad"
    assert res[0]["state"] == "Telangana"
    assert res[0]["timezone"] == "Asia/Kolkata"
    assert res[0]["regional_names"]["te"] == "హైదరాబాద్"


def test_telugu_regional_name_search():
    res = search_locations("విజయవాడ", country_code="IN")
    assert len(res) >= 1
    assert res[0]["name"] == "Vijayawada"


def test_alternate_name_search():
    res = search_locations("Vizag", country_code="IN")
    assert any(loc["name"] == "Visakhapatnam" for loc in res)


def test_india_historical_offset_ist():
    resolved = resolve_local_to_utc("1995-08-14", "06:30", "exact", "Asia/Kolkata")
    assert resolved["timezone_info"]["utc_offset_formatted"] == "UTC+05:30"
    assert resolved["utc_dt"].hour == 1
    assert resolved["utc_dt"].minute == 0


def test_india_ww2_war_time_historical_offset():
    # India observed UTC+06:30 ("War Time") from Sep 1942 to Oct 1945
    resolved = resolve_local_to_utc("1944-05-01", "12:00", "exact", "Asia/Kolkata")
    assert resolved["timezone_info"]["utc_offset_formatted"] == "UTC+06:30"
    assert resolved["utc_dt"].hour == 5
    assert resolved["utc_dt"].minute == 30


def test_us_dst_spring_forward_nonexistent_time_rejected():
    # 2024-03-10 02:30 did not exist in America/New_York
    with pytest.raises(ValueError, match="does not exist"):
        resolve_local_to_utc("2024-03-10", "02:30", "exact", "America/New_York")


def test_us_dst_fall_back_ambiguous_time_flagged():
    # 2024-11-03 01:30 occurred twice in America/New_York
    resolved = resolve_local_to_utc("2024-11-03", "01:30", "exact", "America/New_York")
    assert resolved["timezone_info"]["is_ambiguous"] is True
    assert resolved["timezone_info"]["utc_offset_formatted"] == "UTC-04:00"


def test_unknown_birth_time_never_substitutes_local_time():
    resolved = resolve_local_to_utc("1995-08-14", None, "unknown", "Asia/Kolkata")
    assert resolved["timezone_info"]["local_datetime_iso"] is None
    assert resolved["timezone_info"]["time_accuracy"] == "unknown"


def test_leap_year_date_validation():
    assert parse_birth_date("29/02/2000").year == 2000
    with pytest.raises(ValueError):
        parse_birth_date("29/02/2001")


def test_future_and_pre_1900_dates_rejected():
    with pytest.raises(ValueError, match="1900"):
        parse_birth_date("1899-12-31")
    with pytest.raises(ValueError, match="future"):
        parse_birth_date("2099-01-01")
