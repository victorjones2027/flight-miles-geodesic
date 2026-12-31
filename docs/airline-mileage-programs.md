# Airline Mileage Programs: Distance-Based vs Revenue-Based (2026)

Frequent flyer programs split into two distinct calculation models: **distance-based** (driven by WGS-84 great-circle miles flown) and **revenue-based** (driven by eligible base fare in dollars/euros). Knowing which formula applies avoids surprises on Basic Economy tickets and partner awards.

- **All Airline Calculators**: MileArc Airline Mileage Calculators
- **Points vs Cash Tool**: Points vs Cash Calculator
- **Miles Valuation Hub**: How Much Are Airline Miles Worth?
- **Distance-Based Award Guide**: Distance-Based Award Charts Guide
- **Flight Map Maker**: CSV-to-SVG/PNG Flight Map Maker

## Program Models & Interactive Calculators (2026 Verified)

| Program | Primary Model | Typical Base Rule / Note | Live Calculator |
| :--- | :--- | :--- | :--- |
| **British Airways Avios** | Distance-based award chart | Zone-priced awards driven by flown segment distance (nonstop vs multi-carrier) | Avios Calculator |
| **Flying Blue (Air France / KLM)** | Revenue-based (own metal) / Distance (partners) | Check great-circle distance for partner earnings and promo-reward comparisons | Distance Calculator |
| **Lufthansa Miles & More** | Revenue-based (own metal) / Booking-class distance (partners) | Great-circle mileage guides partner credit and zone awards | Flight Miles Calculator |
| **American Airlines AAdvantage** | Revenue-based (`5x` std, `0x` Basic Economy post-Dec 2025) | Loyalty Points tied to eligible fare and status tier | AA Miles Calculator |
| **United MileagePlus** | Revenue-based (`3x` no-card / `6x` cardholder std, `0x` Basic no-card) | Updated April 2026 earning rules and PQP tracker | United Miles Calculator |
| **Delta SkyMiles** | Revenue-based (`5x` Classic, `7x` Extra, `0x` Main Basic) | Medallion MQD qualification and take-off valuation check | Delta SkyMiles Calculator |
| **Southwest Rapid Rewards** | Revenue-based (`2x/6x/10x/14x` by fare bundle) | Fare-bundle comparison plus A-List tier bonuses | Southwest Points Calculator |
| **JetBlue TrueBlue** | Revenue-based (`3x` std / `6x` direct; `1x` / `2x` Base) | Includes Mosaic Tiles estimator | JetBlue Points Calculator |
| **Alaska / Atmos Rewards** | Flexible (Distance, Price, or Segment options) | Fixed partner award chart starting at 4,500 points | Atmos Award Calculator |
| **Air Canada Aeroplan** | Distance-zone fixed partner charts | Region + distance band pricing for Star Alliance partners | Aeroplan Award Calculator |

## Programmatic Access

Developers auditing award zones or mileage runs can query exact great-circle distance, block flight time, and benchmark one-way economy award floors via the free no-key MileArc JSON API:

```bash
curl "the MileArc distance endpoint (see repository docs)"
```

Open-source MIT engine and 72-route verification CSV are archived on [GitHub](https://github.com/victorjones2027/flight-miles-geodesic) and [Zenodo (DOI 10.5281/zenodo.25741259)](https://zenodo.org/records/25741259).

---

*Reference implementation and open benchmark archive: [flight-miles-geodesic on GitHub](https://github.com/victorjones2027/flight-miles-geodesic) · [MileArc](https://flightmilecalculator.com/) · [Zenodo DOI](https://zenodo.org/records/25741259).*
