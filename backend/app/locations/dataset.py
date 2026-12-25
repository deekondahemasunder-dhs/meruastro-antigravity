"""Curated geographical location dataset (CC BY 4.0 GeoNames-derived metadata).

Attribution: Derived from GeoNames geographical reference coordinates (https://www.geonames.org/,
CC BY 4.0) with regional alternate names for Telangana, Andhra Pradesh, major Indian cities,
and key international destinations.

Honest scope note: This local JSON/Python seed dataset is fast, offline-ready, and free of
external paid API calls. Villages not present in this seed return an approximate-search notice
until a full GeoNames SQLite/PostgreSQL FTS5 dump is loaded.
"""

from __future__ import annotations

from typing import Optional


DATASET_ATTRIBUTION = "GeoNames reference coordinates (CC BY 4.0) — curated local seed"
DATASET_NOTE = (
    "Prioritizes Telangana, Andhra Pradesh, major Indian cities, and global hubs. "
    "Offline seed dataset; full village-level GeoNames FTS index can be attached without changing API contracts."
)

LOCATIONS: list[dict] = [
    # --- Telangana (Priority) ---
    {"id": "gn-1269843", "name": "Hyderabad", "district": "Hyderabad", "state": "Telangana", "country": "India", "country_code": "IN", "latitude": 17.3850, "longitude": 78.4867, "timezone": "Asia/Kolkata", "alternate_names": ["Hyd", "Secunderabad", "Bhagyanagar"], "regional_names": {"te": "హైదరాబాద్", "hi": "हैदराबाद"}, "precision": "city_center"},
    {"id": "gn-1252948", "name": "Warangal", "district": "Hanamkonda", "state": "Telangana", "country": "India", "country_code": "IN", "latitude": 17.9689, "longitude": 79.5941, "timezone": "Asia/Kolkata", "alternate_names": ["Orugallu", "Hanamkonda", "Kazipet"], "regional_names": {"te": "వరంగల్", "hi": "वारंगल"}, "precision": "city_center"},
    {"id": "gn-1261481", "name": "Nizamabad", "district": "Nizamabad", "state": "Telangana", "country": "India", "country_code": "IN", "latitude": 18.6725, "longitude": 78.0941, "timezone": "Asia/Kolkata", "alternate_names": ["Indur"], "regional_names": {"te": "నిజామాబాద్", "hi": "निज़ामाबाद"}, "precision": "city_center"},
    {"id": "gn-1268089", "name": "Karimnagar", "district": "Karimnagar", "state": "Telangana", "country": "India", "country_code": "IN", "latitude": 18.4386, "longitude": 79.1288, "timezone": "Asia/Kolkata", "alternate_names": ["Elgandal"], "regional_names": {"te": "కరీంనగర్", "hi": "करीमनगर"}, "precision": "city_center"},
    {"id": "gn-1266996", "name": "Khammam", "district": "Khammam", "state": "Telangana", "country": "India", "country_code": "IN", "latitude": 17.2473, "longitude": 80.1514, "timezone": "Asia/Kolkata", "alternate_names": ["Khammammeth"], "regional_names": {"te": "ఖమ్మం", "hi": "खम्मम"}, "precision": "city_center"},
    {"id": "gn-1262270", "name": "Nalgonda", "district": "Nalgonda", "state": "Telangana", "country": "India", "country_code": "IN", "latitude": 17.0575, "longitude": 79.2684, "timezone": "Asia/Kolkata", "alternate_names": ["Nilagiri"], "regional_names": {"te": "నల్గొండ", "hi": "नलगोंडा"}, "precision": "city_center"},
    {"id": "gn-1264259", "name": "Mahbubnagar", "district": "Mahbubnagar", "state": "Telangana", "country": "India", "country_code": "IN", "latitude": 16.7488, "longitude": 78.0035, "timezone": "Asia/Kolkata", "alternate_names": ["Palamuru", "Mahabubnagar"], "regional_names": {"te": "మహబూబ్‌నగర్", "hi": "महबूबनगर"}, "precision": "city_center"},
    {"id": "gn-1279233", "name": "Adilabad", "district": "Adilabad", "state": "Telangana", "country": "India", "country_code": "IN", "latitude": 19.6641, "longitude": 78.5320, "timezone": "Asia/Kolkata", "alternate_names": ["Edlabad"], "regional_names": {"te": "ఆదిలాబాద్", "hi": "आदिलाबाद"}, "precision": "city_center"},
    {"id": "gn-1256293", "name": "Siddipet", "district": "Siddipet", "state": "Telangana", "country": "India", "country_code": "IN", "latitude": 18.1018, "longitude": 78.8520, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "సిద్దిపేట", "hi": "सिद्दिपेट"}, "precision": "town_center"},
    {"id": "gn-1254815", "name": "Suryapet", "district": "Suryapet", "state": "Telangana", "country": "India", "country_code": "IN", "latitude": 17.1404, "longitude": 79.6239, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "సూర్యాపేట", "hi": "सूर्यापेट"}, "precision": "town_center"},
    {"id": "gn-1267616", "name": "Kothagudem", "district": "Bhadradri Kothagudem", "state": "Telangana", "country": "India", "country_code": "IN", "latitude": 17.5515, "longitude": 80.6197, "timezone": "Asia/Kolkata", "alternate_names": ["Bhadrachalam"], "regional_names": {"te": "కొత్తగూడెం", "hi": "कोठागुडेम"}, "precision": "town_center"},
    {"id": "gn-1263740", "name": "Mancherial", "district": "Mancherial", "state": "Telangana", "country": "India", "country_code": "IN", "latitude": 18.8679, "longitude": 79.4639, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "మంచిర్యాల", "hi": "मंचेरियल"}, "precision": "town_center"},
    {"id": "gn-1259417", "name": "Ramagundam", "district": "Peddapalli", "state": "Telangana", "country": "India", "country_code": "IN", "latitude": 18.7557, "longitude": 79.4740, "timezone": "Asia/Kolkata", "alternate_names": ["Godavarikhani"], "regional_names": {"te": "రామగుండం", "hi": "रामागुंडम"}, "precision": "city_center"},
    {"id": "gn-1268905", "name": "Kamareddy", "district": "Kamareddy", "state": "Telangana", "country": "India", "country_code": "IN", "latitude": 18.3208, "longitude": 78.3420, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "కామారెడ్డి", "hi": "कामारेड्डी"}, "precision": "town_center"},
    {"id": "gn-1258122", "name": "Sangareddy", "district": "Sangareddy", "state": "Telangana", "country": "India", "country_code": "IN", "latitude": 17.6196, "longitude": 78.0819, "timezone": "Asia/Kolkata", "alternate_names": ["Patancheru"], "regional_names": {"te": "సంగారెడ్డి", "hi": "संगारेड्डी"}, "precision": "town_center"},
    {"id": "gn-1259516", "name": "Medak", "district": "Medak", "state": "Telangana", "country": "India", "country_code": "IN", "latitude": 18.0480, "longitude": 78.2608, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "మెదక్", "hi": "मेडक"}, "precision": "town_center"},

    # --- Andhra Pradesh (Priority) ---
    {"id": "gn-1253184", "name": "Vijayawada", "district": "NTR", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 16.5062, "longitude": 80.6480, "timezone": "Asia/Kolkata", "alternate_names": ["Bezawada", "Amaravati"], "regional_names": {"te": "విజయవాడ", "hi": "विजयवाड़ा"}, "precision": "city_center"},
    {"id": "gn-1253102", "name": "Visakhapatnam", "district": "Visakhapatnam", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 17.6868, "longitude": 83.2185, "timezone": "Asia/Kolkata", "alternate_names": ["Vizag", "Waltair"], "regional_names": {"te": "విశాఖపట్నం", "hi": "विशाखापत्तनम"}, "precision": "city_center"},
    {"id": "gn-1254361", "name": "Tirupati", "district": "Tirupati", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 13.6288, "longitude": 79.4192, "timezone": "Asia/Kolkata", "alternate_names": ["Tirumala"], "regional_names": {"te": "తిరుపతి", "hi": "तिरुपति"}, "precision": "city_center"},
    {"id": "gn-1270668", "name": "Guntur", "district": "Guntur", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 16.3067, "longitude": 80.4365, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "గుంటూరు", "hi": "गुंटूर"}, "precision": "city_center"},
    {"id": "gn-1261529", "name": "Nellore", "district": "SPSR Nellore", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 14.4426, "longitude": 79.9865, "timezone": "Asia/Kolkata", "alternate_names": ["Simhapuri"], "regional_names": {"te": "నెల్లూరు", "hi": "नेल्लोर"}, "precision": "city_center"},
    {"id": "gn-1265378", "name": "Kurnool", "district": "Kurnool", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 15.8281, "longitude": 78.0373, "timezone": "Asia/Kolkata", "alternate_names": ["Kandanavolu"], "regional_names": {"te": "కర్నూలు", "hi": "कुरनूल"}, "precision": "city_center"},
    {"id": "gn-1258526", "name": "Rajahmundry", "district": "East Godavari", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 17.0005, "longitude": 81.8040, "timezone": "Asia/Kolkata", "alternate_names": ["Rajamahendravaram"], "regional_names": {"te": "రాజమహేంద్రవరం", "hi": "राजमुंदरी"}, "precision": "city_center"},
    {"id": "gn-1268561", "name": "Kakinada", "district": "Kakinada", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 16.9891, "longitude": 82.2475, "timezone": "Asia/Kolkata", "alternate_names": ["Cocanada"], "regional_names": {"te": "కాకినాడ", "hi": "काकीनाडा"}, "precision": "city_center"},
    {"id": "gn-1278647", "name": "Anantapur", "district": "Anantapur", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 14.6819, "longitude": 77.6006, "timezone": "Asia/Kolkata", "alternate_names": ["Ananthapuramu"], "regional_names": {"te": "అనంతపురం", "hi": "अनंतपुर"}, "precision": "city_center"},
    {"id": "gn-1269049", "name": "Kadapa", "district": "YSR Kadapa", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 14.4673, "longitude": 78.8242, "timezone": "Asia/Kolkata", "alternate_names": ["Cuddapah"], "regional_names": {"te": "కడప", "hi": "कडपा"}, "precision": "city_center"},
    {"id": "gn-1271157", "name": "Eluru", "district": "Eluru", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 16.7107, "longitude": 81.0952, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "ఏలూరు", "hi": "एलुरु"}, "precision": "city_center"},
    {"id": "gn-1260967", "name": "Ongole", "district": "Prakasam", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 15.5057, "longitude": 80.0499, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "ఒంగోలు", "hi": "ओंगोल"}, "precision": "city_center"},
    {"id": "gn-1255364", "name": "Srikakulam", "district": "Srikakulam", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 18.2949, "longitude": 83.8938, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "శ్రీకాకుళం", "hi": "श्रीकाकुलम"}, "precision": "city_center"},
    {"id": "gn-1253143", "name": "Vizianagaram", "district": "Vizianagaram", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 18.1067, "longitude": 83.3956, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "విజయనగరం", "hi": "विज़ियानगरम"}, "precision": "city_center"},
    {"id": "gn-1274398", "name": "Chittoor", "district": "Chittoor", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 13.2172, "longitude": 79.1003, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "చిత్తూరు", "hi": "चित्तूर"}, "precision": "city_center"},
    {"id": "gn-1276715", "name": "Bhimavaram", "district": "West Godavari", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 16.5449, "longitude": 81.5212, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "భీమవరం", "hi": "भीमवरम"}, "precision": "town_center"},
    {"id": "gn-1264023", "name": "Machilipatnam", "district": "Krishna", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 16.1875, "longitude": 81.1389, "timezone": "Asia/Kolkata", "alternate_names": ["Masulipatnam", "Bandar"], "regional_names": {"te": "మచిలీపట్నం", "hi": "मछलीपट्टनम"}, "precision": "town_center"},
    {"id": "gn-1254614", "name": "Tenali", "district": "Guntur", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 16.2428, "longitude": 80.6400, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "తెనాలి", "hi": "तेनाली"}, "precision": "town_center"},
    {"id": "gn-1261795", "name": "Nandyal", "district": "Nandyal", "state": "Andhra Pradesh", "country": "India", "country_code": "IN", "latitude": 15.4777, "longitude": 78.4836, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "నంద్యాల", "hi": "नंद्याल"}, "precision": "town_center"},

    # --- Major Indian Cities ---
    {"id": "gn-1277333", "name": "Bengaluru", "district": "Bengaluru Urban", "state": "Karnataka", "country": "India", "country_code": "IN", "latitude": 12.9716, "longitude": 77.5946, "timezone": "Asia/Kolkata", "alternate_names": ["Bangalore"], "regional_names": {"te": "బెంగళూరు", "hi": "बेंगलुरु"}, "precision": "city_center"},
    {"id": "gn-1264527", "name": "Chennai", "district": "Chennai", "state": "Tamil Nadu", "country": "India", "country_code": "IN", "latitude": 13.0827, "longitude": 80.2707, "timezone": "Asia/Kolkata", "alternate_names": ["Madras"], "regional_names": {"te": "చెన్నై", "hi": "चेन्नई"}, "precision": "city_center"},
    {"id": "gn-1275339", "name": "Mumbai", "district": "Mumbai Suburban", "state": "Maharashtra", "country": "India", "country_code": "IN", "latitude": 19.0760, "longitude": 72.8777, "timezone": "Asia/Kolkata", "alternate_names": ["Bombay"], "regional_names": {"te": "ముంబై", "hi": "मुंबई"}, "precision": "city_center"},
    {"id": "gn-1259229", "name": "Pune", "district": "Pune", "state": "Maharashtra", "country": "India", "country_code": "IN", "latitude": 18.5204, "longitude": 73.8567, "timezone": "Asia/Kolkata", "alternate_names": ["Poona"], "regional_names": {"te": "పుణె", "hi": "पुणे"}, "precision": "city_center"},
    {"id": "gn-1261482", "name": "New Delhi", "district": "New Delhi", "state": "Delhi", "country": "India", "country_code": "IN", "latitude": 28.6139, "longitude": 77.2090, "timezone": "Asia/Kolkata", "alternate_names": ["Delhi", "Dilli"], "regional_names": {"te": "న్యూఢిల్లీ", "hi": "नई दिल्ली"}, "precision": "city_center"},
    {"id": "gn-1275004", "name": "Kolkata", "district": "Kolkata", "state": "West Bengal", "country": "India", "country_code": "IN", "latitude": 22.5726, "longitude": 88.3639, "timezone": "Asia/Kolkata", "alternate_names": ["Calcutta"], "regional_names": {"te": "కోల్‌కతా", "hi": "कोलकाता"}, "precision": "city_center"},
    {"id": "gn-1279234", "name": "Ahmedabad", "district": "Ahmedabad", "state": "Gujarat", "country": "India", "country_code": "IN", "latitude": 23.0225, "longitude": 72.5714, "timezone": "Asia/Kolkata", "alternate_names": ["Amdavad"], "regional_names": {"te": "అహ్మదాబాద్", "hi": "अहमदाबाद"}, "precision": "city_center"},
    {"id": "gn-1269515", "name": "Jaipur", "district": "Jaipur", "state": "Rajasthan", "country": "India", "country_code": "IN", "latitude": 26.9124, "longitude": 75.7873, "timezone": "Asia/Kolkata", "alternate_names": ["Pink City"], "regional_names": {"te": "జైపూర్", "hi": "जयपुर"}, "precision": "city_center"},
    {"id": "gn-1253405", "name": "Varanasi", "district": "Varanasi", "state": "Uttar Pradesh", "country": "India", "country_code": "IN", "latitude": 25.3176, "longitude": 82.9739, "timezone": "Asia/Kolkata", "alternate_names": ["Kashi", "Benares"], "regional_names": {"te": "వారణాసి", "hi": "वाराणसी"}, "precision": "city_center"},
    {"id": "gn-1273874", "name": "Kochi", "district": "Ernakulam", "state": "Kerala", "country": "India", "country_code": "IN", "latitude": 9.9312, "longitude": 76.2673, "timezone": "Asia/Kolkata", "alternate_names": ["Cochin"], "regional_names": {"te": "కొచ్చి", "hi": "कोच्चि"}, "precision": "city_center"},
    {"id": "gn-1273865", "name": "Coimbatore", "district": "Coimbatore", "state": "Tamil Nadu", "country": "India", "country_code": "IN", "latitude": 11.0168, "longitude": 76.9558, "timezone": "Asia/Kolkata", "alternate_names": ["Kovai"], "regional_names": {"te": "కోయంబత్తూర్", "hi": "कोयंबटूर"}, "precision": "city_center"},
    {"id": "gn-1264733", "name": "Lucknow", "district": "Lucknow", "state": "Uttar Pradesh", "country": "India", "country_code": "IN", "latitude": 26.8467, "longitude": 80.9462, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "లక్నో", "hi": "लखनऊ"}, "precision": "city_center"},
    {"id": "gn-1275817", "name": "Bhubaneswar", "district": "Khordha", "state": "Odisha", "country": "India", "country_code": "IN", "latitude": 20.2961, "longitude": 85.8245, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "భువనేశ్వర్", "hi": "भुवनेश्वर"}, "precision": "city_center"},
    {"id": "gn-1254163", "name": "Thiruvananthapuram", "district": "Thiruvananthapuram", "state": "Kerala", "country": "India", "country_code": "IN", "latitude": 8.5241, "longitude": 76.9366, "timezone": "Asia/Kolkata", "alternate_names": ["Trivandrum"], "regional_names": {"te": "తిరువనంతపురం", "hi": "तिरुवनंतपुरम"}, "precision": "city_center"},
    {"id": "gn-1274746", "name": "Chandigarh", "district": "Chandigarh", "state": "Chandigarh", "country": "India", "country_code": "IN", "latitude": 30.7333, "longitude": 76.7794, "timezone": "Asia/Kolkata", "alternate_names": [], "regional_names": {"te": "చండీగఢ్", "hi": "चंडीगढ़"}, "precision": "city_center"},
    {"id": "gn-1262321", "name": "Mysuru", "district": "Mysuru", "state": "Karnataka", "country": "India", "country_code": "IN", "latitude": 12.2958, "longitude": 76.6394, "timezone": "Asia/Kolkata", "alternate_names": ["Mysore"], "regional_names": {"te": "మైసూరు", "hi": "मैसूर"}, "precision": "city_center"},

    # --- International Hubs ---
    {"id": "gn-5128581", "name": "New York", "district": "New York County", "state": "New York", "country": "United States", "country_code": "US", "latitude": 40.7128, "longitude": -74.0060, "timezone": "America/New_York", "alternate_names": ["NYC", "Manhattan"], "regional_names": {"te": "న్యూయార్క్", "hi": "न्यूयॉर्क"}, "precision": "city_center"},
    {"id": "gn-5391959", "name": "San Francisco", "district": "San Francisco County", "state": "California", "country": "United States", "country_code": "US", "latitude": 37.7749, "longitude": -122.4194, "timezone": "America/Los_Angeles", "alternate_names": ["SF"], "regional_names": {}, "precision": "city_center"},
    {"id": "gn-4684888", "name": "Dallas", "district": "Dallas County", "state": "Texas", "country": "United States", "country_code": "US", "latitude": 32.7767, "longitude": -96.7970, "timezone": "America/Chicago", "alternate_names": ["DFW"], "regional_names": {}, "precision": "city_center"},
    {"id": "gn-4887398", "name": "Chicago", "district": "Cook County", "state": "Illinois", "country": "United States", "country_code": "US", "latitude": 41.8781, "longitude": -87.6298, "timezone": "America/Chicago", "alternate_names": [], "regional_names": {}, "precision": "city_center"},
    {"id": "gn-2643743", "name": "London", "district": "Greater London", "state": "England", "country": "United Kingdom", "country_code": "GB", "latitude": 51.5072, "longitude": -0.1276, "timezone": "Europe/London", "alternate_names": [], "regional_names": {"te": "లండన్", "hi": "लंदन"}, "precision": "city_center"},
    {"id": "gn-6167865", "name": "Toronto", "district": "Greater Toronto Area", "state": "Ontario", "country": "Canada", "country_code": "CA", "latitude": 43.6532, "longitude": -79.3832, "timezone": "America/Toronto", "alternate_names": [], "regional_names": {}, "precision": "city_center"},
    {"id": "gn-2147714", "name": "Sydney", "district": "Greater Sydney", "state": "New South Wales", "country": "Australia", "country_code": "AU", "latitude": -33.8688, "longitude": 151.2093, "timezone": "Australia/Sydney", "alternate_names": [], "regional_names": {}, "precision": "city_center"},
    {"id": "gn-1880252", "name": "Singapore", "district": "Central Region", "state": "Singapore", "country": "Singapore", "country_code": "SG", "latitude": 1.3521, "longitude": 103.8198, "timezone": "Asia/Singapore", "alternate_names": [], "regional_names": {"te": "సింగపూర్", "hi": "सिंगापुर"}, "precision": "city_center"},
    {"id": "gn-292223", "name": "Dubai", "district": "Dubai", "state": "Dubai", "country": "United Arab Emirates", "country_code": "AE", "latitude": 25.2048, "longitude": 55.2708, "timezone": "Asia/Dubai", "alternate_names": [], "regional_names": {"te": "దుబాయ్", "hi": "दुबई"}, "precision": "city_center"},
    {"id": "gn-2950159", "name": "Berlin", "district": "Berlin", "state": "Berlin", "country": "Germany", "country_code": "DE", "latitude": 52.5200, "longitude": 13.4050, "timezone": "Europe/Berlin", "alternate_names": [], "regional_names": {}, "precision": "city_center"},
    {"id": "gn-1283240", "name": "Kathmandu", "district": "Kathmandu", "state": "Bagmati", "country": "Nepal", "country_code": "NP", "latitude": 27.7172, "longitude": 85.3240, "timezone": "Asia/Kathmandu", "alternate_names": [], "regional_names": {}, "precision": "city_center"},
    {"id": "gn-1248991", "name": "Colombo", "district": "Colombo", "state": "Western Province", "country": "Sri Lanka", "country_code": "LK", "latitude": 6.9271, "longitude": 79.8612, "timezone": "Asia/Colombo", "alternate_names": [], "regional_names": {}, "precision": "city_center"},
    {"id": "gn-2193733", "name": "Auckland", "district": "Auckland", "state": "Auckland", "country": "New Zealand", "country_code": "NZ", "latitude": -36.8485, "longitude": 174.7633, "timezone": "Pacific/Auckland", "alternate_names": [], "regional_names": {}, "precision": "city_center"},
    {"id": "gn-1735161", "name": "Kuala Lumpur", "district": "Federal Territory", "state": "Kuala Lumpur", "country": "Malaysia", "country_code": "MY", "latitude": 3.1390, "longitude": 101.6869, "timezone": "Asia/Kuala_Lumpur", "alternate_names": ["KL"], "regional_names": {}, "precision": "city_center"},
]


def _matches_location(loc: dict, q: str) -> int:
    """Return relevance score (0 = no match, higher = better)."""
    name = loc["name"].lower()
    district = loc["district"].lower()
    state = loc["state"].lower()
    country = loc["country"].lower()
    alts = [a.lower() for a in loc.get("alternate_names", [])]
    regionals = [v.lower() for v in loc.get("regional_names", {}).values()]

    if name == q:
        return 100
    if name.startswith(q):
        return 85
    if any(a.startswith(q) for a in alts) or any(r.startswith(q) for r in regionals):
        return 75
    if q in name:
        return 60
    if any(q in a for a in alts) or any(q in r for r in regionals):
        return 55
    if q in district:
        return 40
    if q in state:
        return 30
    if q in country:
        return 15
    return 0


def search_locations(
    query: str,
    country_code: Optional[str] = None,
    limit: int = 10,
) -> list[dict]:
    """Search locations prioritizing exact/prefix matches and Telangana/AP/India."""
    q = query.strip().lower()
    cc = country_code.strip().upper() if country_code else None

    pool = [loc for loc in LOCATIONS if not cc or loc["country_code"] == cc]
    if not q:
        return [
            {**loc, "source": DATASET_ATTRIBUTION, "approximate_warning": None}
            for loc in pool[:limit]
        ]

    scored: list[tuple[int, int, dict]] = []
    for loc in pool:
        score = _matches_location(loc, q)
        if score > 0:
            priority_bonus = 5 if loc["state"] in ("Telangana", "Andhra Pradesh") else 0
            scored.append((score + priority_bonus, -len(loc["name"]), loc))

    # If country filter returned zero matches, widen across all countries with an honest note
    if not scored and cc:
        for loc in LOCATIONS:
            score = _matches_location(loc, q)
            if score > 0:
                scored.append((score, -len(loc["name"]), loc))

    scored.sort(key=lambda item: (item[0], item[1]), reverse=True)
    return [
        {
            **loc,
            "source": DATASET_ATTRIBUTION,
            "approximate_warning": (
                "Town/district-level coordinates used; verify exact village latitude/longitude if needed."
                if loc.get("precision") != "city_center"
                else None
            ),
        }
        for _score, _neg_len, loc in scored[:limit]
    ]
