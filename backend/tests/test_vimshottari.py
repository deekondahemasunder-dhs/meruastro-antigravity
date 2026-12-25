"""20 independently hand-worked Vimshottari Dasha reference test cases."""

from __future__ import annotations

from datetime import datetime, timezone
import pytest
from app.astrology.vimshottari import calculate_vimshottari_dasha, VIMSHOTTARI_ORDER

NAK = 360.0 / 27.0  # 13°20' = 13.3333333333°

# 20 hand-worked cases: (case_id, moon_sidereal_deg, expected_lord, expected_balance_years)
REFERENCE_CASES: list[tuple[str, float, str, float]] = [
    ("case_01_ashwini_start", 0.0, "Ketu", 7.0),
    ("case_02_ashwini_mid", 0.5 * NAK, "Ketu", 3.5),
    ("case_03_bharani_start", 1.0 * NAK, "Venus", 20.0),
    ("case_04_bharani_quarter", 1.25 * NAK, "Venus", 15.0),
    ("case_05_krittika_mid", 2.5 * NAK, "Sun", 3.0),
    ("case_06_rohini_75pct_elapsed", 3.75 * NAK, "Moon", 2.5),
    ("case_07_mrigashira_start", 4.0 * NAK, "Mars", 7.0),
    ("case_08_ardra_half", 5.5 * NAK, "Rahu", 9.0),
    ("case_09_punarvasu_quarter_rem", 6.75 * NAK, "Jupiter", 4.0),
    ("case_10_pushya_start", 7.0 * NAK, "Saturn", 19.0),
    ("case_11_pushya_half", 7.5 * NAK, "Saturn", 9.5),
    ("case_12_ashlesha_start", 8.0 * NAK, "Mercury", 17.0),
    ("case_13_ashlesha_half", 8.5 * NAK, "Mercury", 8.5),
    ("case_14_magha_20pct_elapsed", 9.2 * NAK, "Ketu", 5.6),
    ("case_15_purva_phalguni_half", 10.5 * NAK, "Venus", 10.0),
    ("case_16_uttara_phalguni_half", 11.5 * NAK, "Sun", 3.0),
    ("case_17_hasta_10pct_elapsed", 12.1 * NAK, "Moon", 9.0),
    ("case_18_chitra_half", 13.5 * NAK, "Mars", 3.5),
    ("case_19_swati_half", 14.5 * NAK, "Rahu", 9.0),
    ("case_20_revati_almost_end", 26.9 * NAK, "Mercury", 1.7),
]


@pytest.mark.parametrize("case_id,moon_deg,expected_lord,expected_balance", REFERENCE_CASES)
def test_vimshottari_20_reference_cases(case_id, moon_deg, expected_lord, expected_balance):
    birth_utc = datetime(2000, 1, 1, 0, 0, 0, tzinfo=timezone.utc)
    ref_utc = datetime(2025, 1, 1, 0, 0, 0, tzinfo=timezone.utc)
    result = calculate_vimshottari_dasha(birth_utc, moon_deg, reference_utc=ref_utc)

    assert result["birth_nakshatra_lord"] == expected_lord, case_id
    assert result["birth_balance_years"] == pytest.approx(expected_balance, abs=1e-4), case_id
    assert len(result["periods"]) == 9
    assert result["current_mahadasha"] is not None
    assert result["current_antardasha"] is not None


def test_vimshottari_cycle_order_and_antardasha_sum():
    birth_utc = datetime(1995, 8, 14, 1, 0, 0, tzinfo=timezone.utc)
    # Full Rahu Mahadasha check: start at exact beginning of Ardra (5 * NAK)
    res = calculate_vimshottari_dasha(birth_utc, 5.0 * NAK, reference_utc=datetime(2000, 1, 1, tzinfo=timezone.utc))
    rahu_maha = res["periods"][0]
    assert rahu_maha["planet"] == "Rahu"
    assert rahu_maha["duration_years"] == pytest.approx(18.0, abs=1e-4)
    assert len(rahu_maha["sub_periods"]) == 9
    total_days = sum(sp["duration_days"] for sp in rahu_maha["sub_periods"])
    assert total_days == pytest.approx(18.0 * 365.2425, abs=0.25)

    # Full 9-period sequence sums to 120 years when balance is full
    total_years_cycle = sum(p["duration_years"] for p in res["periods"])
    assert total_years_cycle == pytest.approx(120.0, abs=1e-3)
    assert sum(y for _p, _s, y in VIMSHOTTARI_ORDER) == 120.0
