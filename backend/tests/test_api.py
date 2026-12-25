"""End-to-end FastAPI endpoint integration tests."""

from __future__ import annotations

from fastapi.testclient import TestClient
from app.main import app


client = TestClient(app)


def test_health_endpoint():
    r = client.get("/api/v1/health")
    assert r.status_code == 200
    body = r.json()
    assert body["service"] == "meru-astro-engine"
    assert body["ephemeris"]["ephemeris_file"] == "de440s.bsp"


def test_locations_search_endpoint():
    r = client.get("/api/v1/locations/search?q=Hyderabad&country_code=IN")
    assert r.status_code == 200
    body = r.json()
    assert body["total"] >= 1
    assert body["results"][0]["name"] == "Hyderabad"


def test_methodology_endpoint():
    r = client.get("/api/v1/methodology")
    assert r.status_code == 200
    body = r.json()
    assert "lahiri" in body["ayanamsa"]["supported"]
    assert body["rule_registry_summary"]["verified_rules"] >= 4


def test_horoscope_calculate_live_and_chart_style_invariance():
    payload = {
        "full_name": "Ananya Rao",
        "birth_date": "14/08/1995",
        "birth_time": "06:30",
        "birth_time_accuracy": "exact",
        "latitude": 17.3850,
        "longitude": 78.4867,
        "timezone": "Asia/Kolkata",
        "place_name": "Hyderabad, Telangana, India",
        "report_language": "en",
        "chart_style": "south",
    }
    r_south = client.post("/api/v1/horoscope/calculate", json=payload)
    assert r_south.status_code == 200
    data_south = r_south.json()
    assert data_south["mode"] == "live-engine"
    assert len(data_south["planetary_positions"]) == 9
    assert data_south["d1_chart"]["lagna_available"] is True
    assert data_south["d9_chart"]["lagna_available"] is True

    payload["chart_style"] = "north"
    r_north = client.post("/api/v1/horoscope/calculate", json=payload)
    assert r_north.status_code == 200
    data_north = r_north.json()
    # Changing chart style must NOT alter planetary positions
    assert data_south["planetary_positions"] == data_north["planetary_positions"]


def test_horoscope_unknown_birth_time_withholds_lagna():
    payload = {
        "full_name": "Ravi Kumar",
        "birth_date": "1990-05-10",
        "birth_time": None,
        "birth_time_accuracy": "unknown",
        "latitude": 16.5062,
        "longitude": 80.6480,
        "timezone": "Asia/Kolkata",
        "report_language": "te",
    }
    r = client.post("/api/v1/horoscope/calculate", json=payload)
    assert r.status_code == 200
    body = r.json()
    assert body["birth_profile"]["lagna"] is None
    assert body["d1_chart"]["lagna_available"] is False
    assert any(w["code"] == "UNKNOWN_BIRTH_TIME" for w in body["uncertainty_warnings"])


def test_horoscope_rejects_future_date():
    payload = {
        "full_name": "Test User",
        "birth_date": "2099-01-01",
        "birth_time": "10:00",
        "birth_time_accuracy": "exact",
        "latitude": 17.385,
        "longitude": 78.4867,
        "timezone": "Asia/Kolkata",
    }
    r = client.post("/api/v1/horoscope/calculate", json=payload)
    assert r.status_code == 422
