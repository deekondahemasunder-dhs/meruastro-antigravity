"""Multilingual astronomical & Vedic dictionaries (en, te, hi).

Numerical calculations are ALWAYS performed independently of language.
Only display labels are mapped through these deterministic dictionaries.
"""

from __future__ import annotations

PLANET_TRANSLATIONS: dict[str, dict[str, str]] = {
    "en": {
        "Sun": "Sun", "Moon": "Moon", "Mars": "Mars", "Mercury": "Mercury",
        "Jupiter": "Jupiter", "Venus": "Venus", "Saturn": "Saturn",
        "Rahu": "Rahu", "Ketu": "Ketu",
    },
    "te": {
        "Sun": "సూర్యుడు (రవి)", "Moon": "చంద్రుడు", "Mars": "కుజుడు (అంగారకుడు)",
        "Mercury": "బుధుడు", "Jupiter": "గురుడు (బృహస్పతి)", "Venus": "శుక్రుడు",
        "Saturn": "శని", "Rahu": "రాహువు", "Ketu": "కేతువు",
    },
    "hi": {
        "Sun": "सूर्य", "Moon": "चंद्रमा", "Mars": "मंगल",
        "Mercury": "बुध", "Jupiter": "गुरु (बृहस्पति)", "Venus": "शुक्र",
        "Saturn": "शनि", "Rahu": "राहु", "Ketu": "केतु",
    },
}

PLANET_SYMBOLS: dict[str, str] = {
    "Su": "☉", "Mo": "☽", "Ma": "♂", "Me": "☿", "Ju": "♃",
    "Ve": "♀", "Sa": "♄", "Ra": "☊", "Ke": "☋",
}

RASHI_TRANSLATIONS: dict[str, dict[str, str]] = {
    "en": {
        "Aries": "Aries (Mesha)", "Taurus": "Taurus (Vrishabha)",
        "Gemini": "Gemini (Mithuna)", "Cancer": "Cancer (Karka)",
        "Leo": "Leo (Simha)", "Virgo": "Virgo (Kanya)",
        "Libra": "Libra (Tula)", "Scorpio": "Scorpio (Vrishchika)",
        "Sagittarius": "Sagittarius (Dhanu)", "Capricorn": "Capricorn (Makara)",
        "Aquarius": "Aquarius (Kumbha)", "Pisces": "Pisces (Meena)",
    },
    "te": {
        "Aries": "మేషం", "Taurus": "వృషభం", "Gemini": "మిథునం",
        "Cancer": "కర్కాటకం", "Leo": "సింహం", "Virgo": "కన్య",
        "Libra": "తుల", "Scorpio": "వృశ్చికం", "Sagittarius": "ధనుస్సు",
        "Capricorn": "మకరం", "Aquarius": "కుంభం", "Pisces": "మీనం",
    },
    "hi": {
        "Aries": "मेष", "Taurus": "वृषभ", "Gemini": "मिथुन",
        "Cancer": "कर्क", "Leo": "सिंह", "Virgo": "कन्या",
        "Libra": "तुला", "Scorpio": "वृश्चिक", "Sagittarius": "धनु",
        "Capricorn": "मकर", "Aquarius": "कुंभ", "Pisces": "मीन",
    },
}

NAKSHATRA_TRANSLATIONS: dict[str, dict[str, str]] = {
    "en": {},
    "te": {
        "Ashwini": "అశ్విని", "Bharani": "భరణి", "Krittika": "కృత్తిక",
        "Rohini": "రోహిణి", "Mrigashira": "మృగశిర", "Ardra": "ఆర్ద్ర",
        "Punarvasu": "పునర్వసు", "Pushya": "పుష్యమి", "Ashlesha": "ఆశ్లేష",
        "Magha": "మఘ", "Purva Phalguni": "పుబ్బ", "Uttara Phalguni": "ఉత్తర",
        "Hasta": "హస్త", "Chitra": "చిత్త", "Swati": "స్వాతి",
        "Vishakha": "విశాఖ", "Anuradha": "అనూరాధ", "Jyeshtha": "జ్యేష్ఠ",
        "Mula": "మూల", "Purva Ashadha": "పూర్వాషాఢ", "Uttara Ashadha": "ఉత్తరాషాఢ",
        "Shravana": "శ్రవణం", "Dhanishta": "ధనిష్ఠ", "Shatabhisha": "శతభిషం",
        "Purva Bhadrapada": "పూర్వాభాద్ర", "Uttara Bhadrapada": "ఉత్తరాభాద్ర",
        "Revati": "రేవతి",
    },
    "hi": {
        "Ashwini": "अश्विनी", "Bharani": "भरणी", "Krittika": "कृत्तिका",
        "Rohini": "रोहिणी", "Mrigashira": "मृगशिरा", "Ardra": "आर्द्रा",
        "Punarvasu": "पुनर्वसु", "Pushya": "पुष्य", "Ashlesha": "आश्लेषा",
        "Magha": "मघा", "Purva Phalguni": "पूर्वा फाल्गुनी", "Uttara Phalguni": "उत्तरा फाल्गुनी",
        "Hasta": "हस्त", "Chitra": "चित्रा", "Swati": "स्वाति",
        "Vishakha": "विशाखा", "Anuradha": "अनुराधा", "Jyeshtha": "ज्येष्ठा",
        "Mula": "मूल", "Purva Ashadha": "पूर्वाषाढ़ा", "Uttara Ashadha": "उत्तराषाढ़ा",
        "Shravana": "श्रवण", "Dhanishta": "धनिष्ठा", "Shatabhisha": "शतभिषा",
        "Purva Bhadrapada": "पूर्वाभाद्रपद", "Uttara Bhadrapada": "उत्तराभाद्रपद",
        "Revati": "रेवती",
    },
}

WEEKDAY_TRANSLATIONS: dict[str, dict[str, str]] = {
    "en": {},
    "te": {
        "Monday": "సోమవారం", "Tuesday": "మంగళవారం", "Wednesday": "బుధవారం",
        "Thursday": "గురువారం", "Friday": "శుక్రవారం", "Saturday": "శనివారం",
        "Sunday": "ఆదివారం",
    },
    "hi": {
        "Monday": "सोमवार", "Tuesday": "मंगलवार", "Wednesday": "बुधवार",
        "Thursday": "गुरुवार", "Friday": "शुक्रवार", "Saturday": "शनिवार",
        "Sunday": "रविवार",
    },
}


def translate_planet(name: str, lang: str) -> str:
    return PLANET_TRANSLATIONS.get(lang, PLANET_TRANSLATIONS["en"]).get(name, name)


def translate_rashi(name: str, lang: str) -> str:
    return RASHI_TRANSLATIONS.get(lang, RASHI_TRANSLATIONS["en"]).get(name, name)


def translate_nakshatra(name: str, lang: str) -> str:
    return NAKSHATRA_TRANSLATIONS.get(lang, {}).get(name, name)


def translate_weekday(name: str, lang: str) -> str:
    return WEEKDAY_TRANSLATIONS.get(lang, {}).get(name, name)
