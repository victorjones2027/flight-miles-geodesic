"""
title: MileArc Flight Distance & EU261 Calculator
author: MileArc (flightmilecalculator.com)
description: Zero-key WGS-84 Vincenty flight distance (mi/km/nm), block time, CO2 proxy, and EU261/UK261 distance tier lookup across 4,080+ airports.
version: 1.0.0
license: MIT
"""

import json
import sys
import unittest
import urllib.parse
import urllib.request
from unittest.mock import patch


def _format_response(data: dict) -> str:
    d = data.get("distance", {})
    ft = data.get("flightTime", {})
    em = data.get("emissionsProxy", {})
    eu = data.get("eu261", {})
    lines = [
        f"Route: {data.get('route', 'N/A')} ({'round-trip' if data.get('roundTrip') else 'one-way'}, {data.get('cabin', 'economy')})",
        f"Distance ({d.get('model', 'WGS-84 Vincenty')}): {d.get('statuteMiles', '?')} mi | {d.get('kilometers', '?')} km | {d.get('nauticalMiles', '?')} nm",
        f"Bearing: {d.get('initialBearing', '?')} -> {d.get('finalBearing', '?')}",
        f"Estimated Flight Time: {ft.get('estimatedFormatted', '?')}",
        f"CO2 Proxy (ICAO v13.1): {em.get('co2Kg', '?')} kg ({em.get('co2Lbs', '?')} lbs)",
    ]
    if eu:
        lines.append(
            f"EU261/UK261: directKm={eu.get('directKm', '?')}, touchesEu={eu.get('touchesEu')}, touchesUk={eu.get('touchesUk')}"
        )
    lines.append("Source: https://flightmilecalculator.com/")
    return "\n".join(lines)


class Tools:
    def get_flight_distance(
        self,
        origin: str,
        destination: str,
        round_trip: bool = False,
        cabin: str = "economy",
    ) -> str:
        """
        Calculate exact WGS-84 Vincenty flight distance, block time, CO2 proxy,
        and EU261/UK261 jurisdiction hints between two IATA airports.

        :param origin: 3-letter IATA origin airport code (e.g., JFK)
        :param destination: 3-letter IATA destination airport code (e.g., LHR)
        :param round_trip: Set True for round-trip distance and emissions
        :param cabin: One of economy, premiumEconomy, business, first
        """
        valid_cabins = {"economy", "premiumEconomy", "business", "first"}
        cab = cabin if cabin in valid_cabins else "economy"
        params = {
            "from": origin.strip().upper(),
            "to": destination.strip().upper(),
            "cabin": cab,
        }
        if round_trip:
            params["rt"] = "1"
        url = "https://flightmilecalculator.com/api/distance?" + urllib.parse.urlencode(params)
        req = urllib.request.Request(url, headers={"User-Agent": "MileArc-OpenWebUI/1.0"})
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        return _format_response(data)


class _MockHTTPResponse:
    def __init__(self, payload: dict):
        self._bytes = json.dumps(payload).encode("utf-8")

    def read(self) -> bytes:
        return self._bytes

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc, tb):
        return False


class TestMileArcTool(unittest.TestCase):
    def test_get_flight_distance_mocked(self):
        sample = {
            "route": "JFK-LHR",
            "roundTrip": False,
            "cabin": "economy",
            "distance": {
                "model": "WGS-84 Vincenty ellipsoid",
                "statuteMiles": 3452,
                "kilometers": 5555,
                "nauticalMiles": 2999,
                "initialBearing": "051 deg NE",
                "finalBearing": "108 deg E",
            },
            "flightTime": {"estimatedFormatted": "6h 55m"},
            "emissionsProxy": {"co2Kg": 333, "co2Lbs": 734},
            "eu261": {"directKm": 5555, "touchesEu": False, "touchesUk": True},
        }
        with patch("urllib.request.urlopen", return_value=_MockHTTPResponse(sample)) as m:
            out = Tools().get_flight_distance("jfk", "lhr", round_trip=False, cabin="economy")
            called_url = m.call_args[0][0].full_url
            self.assertIn("from=JFK", called_url)
            self.assertIn("to=LHR", called_url)
            self.assertIn("3452 mi", out)
            self.assertIn("5555 km", out)
            self.assertIn("touchesUk=True", out)


if __name__ == "__main__" and "--test" in sys.argv:
    sys.argv.remove("--test")
    unittest.main()
