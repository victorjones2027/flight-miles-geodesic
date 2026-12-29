# Airline Mileage Programs: Distance-Based vs Revenue-Based (2026)

Frequent flyer programs split into two distinct calculation models: **distance-based** (driven by WGS-84 great-circle miles flown) and **revenue-based** (driven by eligible base fare in dollars/euros). Knowing which formula applies avoids surprises on Basic Economy tickets and partner awards.

- **All Airline Calculators**: [MileArc Airline Mileage Calculators](https://flightmilecalculator.com/airlines/)
- **Points vs Cash Tool**: [Points vs Cash Calculator](https://flightmilecalculator.com/points-vs-cash-calculator/)
- **Miles Valuation Hub**: [How Much Are Airline Miles Worth?](https://flightmilecalculator.com/miles-value/)
- **Distance-Based Award Guide**: [Distance-Based Award Charts Guide](https://flightmilecalculator.com/guides/distance-based-award-charts-guide/)
- **Flight Map Maker**: [CSV-to-SVG/PNG Flight Map Maker](https://flightmilecalculator.com/flight-map-maker/)

## Program Models & Interactive Calculators (2026 Verified)

| Program | Primary Model | Typical Base Rule / Note | Live Calculator |
| :--- | :--- | :--- | :--- |
| **British Airways Avios** | Distance-based award chart | Zone-priced awards driven by flown segment distance (nonstop vs multi-carrier) | [Avios Calculator](https://flightmilecalculator.com/award/avios-calculator/) |
| **Flying Blue (Air France / KLM)** | Revenue-based (own metal) / Distance (partners) | Check great-circle distance for partner earnings and promo-reward comparisons | [Distance Calculator](https://flightmilecalculator.com/airport-distance-calculator/) |
| **Lufthansa Miles & More** | Revenue-based (own metal) / Booking-class distance (partners) | Great-circle mileage guides partner credit and zone awards | [Flight Miles Calculator](https://flightmilecalculator.com/) |
| **American Airlines AAdvantage** | Revenue-based (`5x` std, `0x` Basic Economy post-Dec 2025) | Loyalty Points tied to eligible fare and status tier | [AA Miles Calculator](https://flightmilecalculator.com/airlines/american-airlines-miles-calculator/) |
| **United MileagePlus** | Revenue-based (`3x` no-card / `6x` cardholder std, `0x` Basic no-card) | Updated April 2026 earning rules and PQP tracker | [United Miles Calculator](https://flightmilecalculator.com/airlines/united-miles-calculator/) |
| **Delta SkyMiles** | Revenue-based (`5x` Classic, `7x` Extra, `0x` Main Basic) | Medallion MQD qualification and take-off valuation check | [Delta SkyMiles Calculator](https://flightmilecalculator.com/airlines/delta-miles-calculator/) |
| **Southwest Rapid Rewards** | Revenue-based (`2x/6x/10x/14x` by fare bundle) | Fare-bundle comparison plus A-List tier bonuses | [Southwest Points Calculator](https://flightmilecalculator.com/airlines/southwest-points-calculator/) |
| **JetBlue TrueBlue** | Revenue-based (`3x` std / `6x` direct; `1x` / `2x` Base) | Includes Mosaic Tiles estimator | [JetBlue Points Calculator](https://flightmilecalculator.com/airlines/jetblue-points-calculator/) |
| **Alaska / Atmos Rewards** | Flexible (Distance, Price, or Segment options) | Fixed partner award chart starting at 4,500 points | [Atmos Award Calculator](https://flightmilecalculator.com/award/atmos-award-calculator/) |
| **Air Canada Aeroplan** | Distance-zone fixed partner charts | Region + distance band pricing for Star Alliance partners | [Aeroplan Award Calculator](https://flightmilecalculator.com/award/aeroplan-award-calculator/) |

## Programmatic Access

Developers auditing award zones or mileage runs can query exact great-circle distance, block flight time, and benchmark one-way economy award floors via the free no-key [MileArc JSON API](https://flightmilecalculator.com/api/):

```bash
curl "https://flightmilecalculator.com/api/distance?from=JFK&to=LHR"
```

Open-source MIT engine and 72-route verification CSV are archived on [GitHub](https://github.com/victorjones2027/flight-miles-geodesic) and [Zenodo (DOI 10.5281/zenodo.25741259)](https://zenodo.org/records/25741259).
