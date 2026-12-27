# Free Google Sheets Flight Distance, Flight Time & Scope 3 CO2 Tracker

Calculate exact **WGS-84 Vincenty great-circle distance**, **estimated flight time**, and **ICAO v13.1 proxy CO2 emissions** inside Google Sheets — zero API keys, zero paid add-ons, and 6-hour script caching built in.

Powered by the free, unauthenticated [MileArc Flight Distance API](https://flightmilecalculator.com/api/).

## 60-Second Install

1. Open any Google Sheet.
2. Go to **Extensions → Apps Script**.
3. Delete the placeholder code and paste the contents of [`milearc-sheets.gs`](./milearc-sheets.gs).
4. Click **Save** (no API key or environment variables needed).
5. Return to your sheet and use the custom formulas below.

## Available Formulas

| Formula | Example | Verified Output |
| :--- | :--- | :--- |
| `=MILEARC_DISTANCE(from, to, [unit], [roundTrip])` | `=MILEARC_DISTANCE("LAX", "NRT")` | `5450.9` (statute miles) |
| Distance in km | `=MILEARC_DISTANCE("LAX", "NRT", "km")` | `8772.3` |
| Distance in nautical miles | `=MILEARC_DISTANCE("LAX", "NRT", "nm")` | `4736.7` |
| Round-trip distance | `=MILEARC_DISTANCE("LAX", "NRT", "mi", TRUE)` | `10901.7` |
| `=MILEARC_FLIGHT_TIME(from, to, [roundTrip])` | `=MILEARC_FLIGHT_TIME("LAX", "NRT")` | `10h 25m` |
| `=MILEARC_CO2(from, to, [cabin], [unit], [roundTrip])` | `=MILEARC_CO2("LAX", "NRT", "economy")` | `434` (kg CO2 proxy) |
| Business class CO2 (lbs) | `=MILEARC_CO2("LAX", "NRT", "business", "lb")` | `2870` |

Supported `cabin` values: `economy` (default), `premiumEconomy`, `business`, `first`.

## Sample Corporate Travel / Scope 3 Category 6 Log

| A (From) | B (To) | C (Cabin) | D (Miles) | E (Block Time) | F (CO2 kg) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `LAX` | `NRT` | `business` | `=MILEARC_DISTANCE(A2,B2,"mi")` | `=MILEARC_FLIGHT_TIME(A2,B2)` | `=MILEARC_CO2(A2,B2,C2,"kg")` |
| `JFK` | `LHR` | `economy` | `=MILEARC_DISTANCE(A3,B3,"mi")` | `=MILEARC_FLIGHT_TIME(A3,B3)` | `=MILEARC_CO2(A3,B3,C3,"kg")` |

## Companion Free Web Tools

- **API Documentation:** https://flightmilecalculator.com/api/
- **Browser Batch CSV Calculator (unlimited rows, no login):** https://flightmilecalculator.com/batch-calculator/
- **Flight CO2 Emissions Calculator (Scope 3 proxy):** https://flightmilecalculator.com/flight-co2-calculator/
- **Flight Miles & Route Calculator:** https://flightmilecalculator.com/

*Independent unofficial estimator. Emissions figures are indicative proxies based on ICAO Carbon Emissions Methodology v13.1 for planning and educational use.*
