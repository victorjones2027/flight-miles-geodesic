"""Zero-dependency pure-Python (stdlib only) WGS-84 Vincenty great-circle
flight distance, Haversine drift, and EU261/UK261 distance tier auditor.

Mirrors flight-miles-geodesic (JS/npm + Go/pkg.go.dev) powering MileArc:
  https://flightmilecalculator.com/
  https://flightmilecalculator.com/guides/eu261-flight-distance-compensation/
  https://zenodo.org/records/25741259  (DOI 10.5281/zenodo.25741259)

Run:
  python examples/python_eu261_audit.py
  python examples/python_eu261_audit.py --test
"""
import math
import sys
import unittest

WGS84_A = 6378137.0
WGS84_F = 1.0 / 298.257223563
WGS84_B = (1.0 - WGS84_F) * WGS84_A
EARTH_RADIUS_MILES = 3958.7613
METERS_PER_MILE = 1609.344
METERS_PER_NM = 1852.0
KM_PER_MILE = 1.609344


def haversine_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    d_lat = math.radians(lat2 - lat1)
    d_lon = math.radians(lon2 - lon1)
    a = (
        math.sin(d_lat / 2.0) ** 2
        + math.cos(math.radians(lat1))
        * math.cos(math.radians(lat2))
        * math.sin(d_lon / 2.0) ** 2
    )
    return EARTH_RADIUS_MILES * 2.0 * math.atan2(math.sqrt(a), math.sqrt(1.0 - a)) * KM_PER_MILE


def vincenty_geodesic(lat1: float, lon1: float, lat2: float, lon2: float) -> dict:
    if abs(lat1 - lat2) < 1e-9 and abs(lon1 - lon2) < 1e-9:
        return {"miles": 0.0, "km": 0.0, "nm": 0.0, "model": "WGS-84 Vincenty"}

    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    L = math.radians(lon2 - lon1)
    U1 = math.atan((1.0 - WGS84_F) * math.tan(phi1))
    U2 = math.atan((1.0 - WGS84_F) * math.tan(phi2))
    sinU1, cosU1 = math.sin(U1), math.cos(U1)
    sinU2, cosU2 = math.sin(U2), math.cos(U2)

    lam = L
    lam_p = 2.0 * math.pi
    iters = 100
    sin_sigma = cos_sigma = sigma = sin_alpha = cos_sq_alpha = cos2_sigma_m = 0.0

    while abs(lam - lam_p) > 1e-12 and iters > 0:
        iters -= 1
        sin_lam, cos_lam = math.sin(lam), math.cos(lam)
        sin_sigma = math.sqrt(
            (cosU2 * sin_lam) ** 2 + (cosU1 * sinU2 - sinU1 * cosU2 * cos_lam) ** 2
        )
        if sin_sigma == 0.0:
            break
        cos_sigma = sinU1 * sinU2 + cosU1 * cosU2 * cos_lam
        sigma = math.atan2(sin_sigma, cos_sigma)
        sin_alpha = (cosU1 * cosU2 * sin_lam) / sin_sigma
        cos_sq_alpha = 1.0 - sin_alpha * sin_alpha
        cos2_sigma_m = (
            cos_sigma - (2.0 * sinU1 * sinU2) / cos_sq_alpha if cos_sq_alpha != 0.0 else 0.0
        )
        c = (WGS84_F / 16.0) * cos_sq_alpha * (4.0 + WGS84_F * (4.0 - 3.0 * cos_sq_alpha))
        lam_p = lam
        lam = L + (1.0 - c) * WGS84_F * sin_alpha * (
            sigma
            + c * sin_sigma * (cos2_sigma_m + c * cos_sigma * (-1.0 + 2.0 * cos2_sigma_m ** 2))
        )

    if iters == 0:
        km = haversine_km(lat1, lon1, lat2, lon2)
        return {"miles": km / KM_PER_MILE, "km": km, "nm": km * 1000.0 / METERS_PER_NM, "model": "Sphere fallback"}

    u_sq = cos_sq_alpha * (WGS84_A ** 2 - WGS84_B ** 2) / (WGS84_B ** 2)
    A = 1.0 + (u_sq / 16384.0) * (4096.0 + u_sq * (-768.0 + u_sq * (320.0 - 175.0 * u_sq)))
    B = (u_sq / 1024.0) * (256.0 + u_sq * (-128.0 + u_sq * (74.0 - 47.0 * u_sq)))
    d_sigma = B * sin_sigma * (
        cos2_sigma_m
        + (B / 4.0)
        * (
            cos_sigma * (-1.0 + 2.0 * cos2_sigma_m ** 2)
            - (B / 6.0)
            * cos2_sigma_m
            * (-3.0 + 4.0 * sin_sigma ** 2)
            * (-3.0 + 4.0 * cos2_sigma_m ** 2)
        )
    )
    meters = WGS84_B * A * (sigma - d_sigma)
    return {
        "miles": meters / METERS_PER_MILE,
        "km": meters / 1000.0,
        "nm": meters / METERS_PER_NM,
        "model": "WGS-84 Vincenty",
    }


def classify_eu261_band(direct_km: float, intra_eu: bool = False) -> dict:
    km = round(direct_km)
    if km <= 1500:
        return {"km": km, "band": "Short-haul <= 1,500 km", "eu261_eur": 250, "uk261_gbp": 220}
    if intra_eu:
        return {
            "km": km,
            "band": "Intra-EU > 1,500 km (capped)",
            "eu261_eur": 400,
            "uk261_gbp": 350 if km <= 3500 else 520,
        }
    if km <= 3500:
        return {"km": km, "band": "Medium-haul 1,500-3,500 km", "eu261_eur": 400, "uk261_gbp": 350}
    return {"km": km, "band": "Long-haul > 3,500 km", "eu261_eur": 600, "uk261_gbp": 520}


AIRPORTS = {
    "LAX": (33.942501, -118.407997),
    "NRT": (35.764702, 140.386002),
    "EDI": (55.950145, -3.372288),
    "LHR": (51.4706, -0.461941),
    "JFK": (40.639447, -73.779317),
    "FCO": (41.800278, 12.238889),
    "LIS": (38.7813, -9.13592),
    "ATH": (37.9364, 23.9445),
    "CAI": (30.121901, 31.4056),
    "ORD": (41.9786, -87.9048),
}


class TestGeodesicParity(unittest.TestCase):
    def test_lax_nrt_parity(self):
        g = vincenty_geodesic(*AIRPORTS["LAX"], *AIRPORTS["NRT"])
        self.assertEqual(round(g["miles"]), 5451)
        self.assertEqual(round(g["nm"]), 4737)
        self.assertEqual(g["model"], "WGS-84 Vincenty")

    def test_edi_lhr_jfk_connecting_rule(self):
        leg1 = vincenty_geodesic(*AIRPORTS["EDI"], *AIRPORTS["LHR"])["km"]
        leg2 = vincenty_geodesic(*AIRPORTS["LHR"], *AIRPORTS["JFK"])["km"]
        direct = vincenty_geodesic(*AIRPORTS["EDI"], *AIRPORTS["JFK"])["km"]
        self.assertEqual(round(leg1 + leg2), 6089)
        self.assertEqual(round(direct), 5239)
        self.assertEqual(classify_eu261_band(direct)["eu261_eur"], 600)

    def test_borderline_bands(self):
        fco = vincenty_geodesic(*AIRPORTS["LHR"], *AIRPORTS["FCO"])["km"]
        lis = vincenty_geodesic(*AIRPORTS["LHR"], *AIRPORTS["LIS"])["km"]
        ath = vincenty_geodesic(*AIRPORTS["LHR"], *AIRPORTS["ATH"])["km"]
        self.assertEqual(classify_eu261_band(fco)["eu261_eur"], 250)
        self.assertEqual(classify_eu261_band(lis)["eu261_eur"], 400)
        self.assertEqual(classify_eu261_band(ath, intra_eu=True)["eu261_eur"], 400)


def main() -> None:
    if "--test" in sys.argv:
        sys.argv.remove("--test")
        unittest.main()
        return

    sample = [
        (["LHR", "FCO"], False),
        (["LHR", "LIS"], False),
        (["LHR", "ATH"], True),
        (["LHR", "CAI"], False),
        (["ORD", "LHR"], False),
        (["EDI", "LHR", "JFK"], False),
    ]
    print("Itinerary,FlownKm,DirectKm,HaversineDriftKm,EU261_EUR,UK261_GBP,Band")
    for stops, intra in sample:
        flown = sum(
            vincenty_geodesic(*AIRPORTS[stops[i]], *AIRPORTS[stops[i + 1]])["km"]
            for i in range(len(stops) - 1)
        )
        direct = vincenty_geodesic(*AIRPORTS[stops[0]], *AIRPORTS[stops[-1]])["km"]
        drift = haversine_km(*AIRPORTS[stops[0]], *AIRPORTS[stops[-1]]) - direct
        band = classify_eu261_band(direct, intra_eu=intra)
        print(
            f"{'-'.join(stops)},{round(flown)},{direct:.2f},{drift:.2f},"
            f"{band['eu261_eur']},{band['uk261_gbp']},\"{band['band']}\""
        )


if __name__ == "__main__":
    main()
