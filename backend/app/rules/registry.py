"""Structured traditional Vedic astrology rule registry (non-invented, source-linked).

Every rule carries explicit verification status so unverified Yogas/Doshas are never
presented as established astronomical calculations.
"""

from __future__ import annotations

from dataclasses import dataclass, asdict


@dataclass(frozen=True)
class AstrologyRule:
    rule_id: str
    name: str
    category: str
    traditional_source: str
    reference: str
    conditions: str
    exceptions: str
    regional_variations: str
    verification_status: str  # verified | documented_pending_engine | draft
    test_cases: list[str]


RULE_REGISTRY: list[AstrologyRule] = [
    AstrologyRule(
        rule_id="CORE_RASHI_WHOLE_SIGN",
        name="Sidereal Rashi Placement (30° division)",
        category="Core Calculation",
        traditional_source="Brihat Parashara Hora Shastra (BPHS)",
        reference="Ch. 4 (Rashi Swaroopa)",
        conditions="floor(sidereal_longitude / 30°) + 1 maps [0°, 360°) to Aries (1) .. Pisces (12).",
        exceptions="None; exact boundary at 30° multiples belongs to the next sign.",
        regional_variations="Universal across South, North, and East Indian traditions.",
        verification_status="verified",
        test_cases=["test_rashi_boundaries", "test_wrap_around_360"],
    ),
    AstrologyRule(
        rule_id="CORE_NAKSHATRA_27",
        name="27 Nakshatra & 4 Pada Division",
        category="Core Calculation",
        traditional_source="Surya Siddhanta / BPHS",
        reference="BPHS Ch. 3 & Ch. 46",
        conditions="Each Nakshatra spans exactly 13°20' (800'); each Pada spans 3°20' (200').",
        exceptions="Abhijit is omitted in standard 27-Nakshatra Vimshottari calculation.",
        regional_variations="Universal in standard Nirayana Jyotisha.",
        verification_status="verified",
        test_cases=["test_nakshatra_boundaries", "test_pada_boundaries"],
    ),
    AstrologyRule(
        rule_id="CORE_D9_NAVAMSA",
        name="D9 Navamsa Divisional Chart",
        category="Divisional Chart",
        traditional_source="Brihat Parashara Hora Shastra (BPHS)",
        reference="Ch. 6 (Shodashavarga)",
        conditions="9 divisions of 3°20' per sign. Fire->Aries, Earth->Capricorn, Air->Libra, Water->Cancer.",
        exceptions="None for Parashara standard D9.",
        regional_variations="Consistent across standard Parashara software.",
        verification_status="verified",
        test_cases=["test_d9_element_starts", "test_d9_boundaries"],
    ),
    AstrologyRule(
        rule_id="CORE_VIMSHOTTARI_120",
        name="Vimshottari 120-Year Dasha",
        category="Dasha System",
        traditional_source="Brihat Parashara Hora Shastra (BPHS)",
        reference="Ch. 46 (Dashadhyaya)",
        conditions="Start lord determined by Moon's sidereal Nakshatra; balance proportional to remaining arc.",
        exceptions="Year-length convention varies (365.2425 Gregorian, 365.25 Julian, or 360 Savana days).",
        regional_variations="Documented year length is explicitly returned in API metadata.",
        verification_status="verified",
        test_cases=["test_vimshottari_20_reference_cases"],
    ),
    AstrologyRule(
        rule_id="YOGA_GAJAKESARI",
        name="Gajakesari Yoga",
        category="Yoga",
        traditional_source="Brihat Parashara Hora Shastra (BPHS)",
        reference="Ch. 41 (Rajayoga) / Phaladeepika Ch. 6",
        conditions="Jupiter occupies a Kendra (1st, 4th, 7th, or 10th house) counted from the Moon.",
        exceptions="Debilitation, combustion, or severe malefic affliction modifies classical strength.",
        regional_variations="Some commentators also evaluate Kendra from Lagna; kept strictly uncomputed until verified.",
        verification_status="documented_pending_engine",
        test_cases=[],
    ),
    AstrologyRule(
        rule_id="YOGA_BUDHADITYA",
        name="Budhaditya Yoga",
        category="Yoga",
        traditional_source="Phaladeepika / Classical Compendia",
        reference="Ch. 6",
        conditions="Sun and Mercury occupy the same sidereal zodiac sign.",
        exceptions="Mercury combustion degree (within ~14° direct / ~12° retrograde) is traditionally considered.",
        regional_variations="Evaluated with dignity rather than treated as rare.",
        verification_status="documented_pending_engine",
        test_cases=[],
    ),
    AstrologyRule(
        rule_id="DOSHA_KUJA_MANGLIK",
        name="Kuja (Manglik) Placement Reference",
        category="Dosha",
        traditional_source="Muhurta Chintamani / Regional Parihara Texts",
        reference="Vivaha Prakarana",
        conditions="Mars in 1st, 2nd, 4th, 7th, 8th, or 12th house from Lagna (regional inclusion of 2nd varies).",
        exceptions="Numerous classical Pariharas (own/exalted sign, Jupiter aspect, sign-specific rules).",
        regional_variations="South vs North Indian definitions differ on the 2nd house and Moon/Venus references.",
        verification_status="documented_pending_engine",
        test_cases=[],
    ),
]


def get_registry_summary() -> dict[str, int]:
    total = len(RULE_REGISTRY)
    verified = sum(1 for r in RULE_REGISTRY if r.verification_status == "verified")
    pending = sum(1 for r in RULE_REGISTRY if r.verification_status == "documented_pending_engine")
    return {"total_rules": total, "verified_rules": verified, "pending_verification": pending}


def list_rules() -> list[dict]:
    return [asdict(r) for r in RULE_REGISTRY]
