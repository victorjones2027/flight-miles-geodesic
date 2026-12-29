# EU261 & UK261 Distance Bands and 14 Long-Haul Routes

Under EC Regulation 261/2004 (EU261) and post-Brexit UK261, statutory passenger compensation for eligible flight delays and cancellations scales across three rigid great-circle distance tiers. Measuring the right distance between airport reference points (IATA codes) determines the maximum payout tier.

- **Interactive Checker**: [EU261 & UK261 Flight Distance Compensation Guide](https://flightmilecalculator.com/guides/eu261-flight-distance-compensation/)
- **General Calculator**: [MileArc Flight Miles Calculator](https://flightmilecalculator.com/)
- **Airport Distance Tool**: [Airport Distance Calculator](https://flightmilecalculator.com/airport-distance-calculator/)
- **Free JSON API**: [MileArc Aviation Distance API](https://flightmilecalculator.com/api/)
- **Permanent DOI Dataset**: [Zenodo 10.5281/zenodo.25741259](https://zenodo.org/records/25741259)

## Statutory Compensation Thresholds

| Great-Circle Distance | EU261 Payout | UK261 Payout | Key Rule |
| :--- | ---: | ---: | :--- |
| `<= 1,500 km` | EUR 250 | GBP 220 | Short-haul flights |
| `1,500-3,500 km` (or intra-EU `> 1,500 km`) | EUR 400 | GBP 350 | Medium-haul & intra-EU cap |
| `> 3,500 km` (non-intra-EU) | EUR 600 | GBP 520 | Reduced 50% for 3-4h arrival delay |

For multi-leg itineraries booked on a single reservation (**ECJ Case C-559/16**, *Bossen v Brussels Airlines*), distance is measured directly between the initial departure airport and the final destination rather than adding segments together (for example, `EDI -> LHR -> JFK` flies `6,089 km` across two legs, while the direct statutory distance is `5,239 km`).

## 14 High-Value Long-Haul EU/UK Routes (WGS-84 Verified)

All 14 routes below exceed `3,500 km` direct great-circle distance (EUR 600 / GBP 520 top tier when eligible) and illustrate how spherical Haversine systematically drifts from WGS-84 Vincenty:

| Route | WGS-84 km | WGS-84 mi | Haversine Drift km | EU261 / UK261 | Route Reference |
| :--- | ---: | ---: | ---: | :--- | :--- |
| `JFK-LHR` | 5,554.73 | 3,451.55 | -14.89 | EUR 600 / GBP 520 | [JFK-LHR](https://flightmilecalculator.com/routes/jfk-to-lhr/) |
| `BOS-LHR` | 5,254.68 | 3,265.10 | -14.56 | EUR 600 / GBP 520 | [BOS-LHR](https://flightmilecalculator.com/routes/bos-to-lhr/) |
| `ORD-LHR` | 6,361.55 | 3,952.89 | -17.67 | EUR 600 / GBP 520 | [ORD-LHR](https://flightmilecalculator.com/routes/ord-to-lhr/) |
| `ATL-LHR` | 6,776.46 | 4,210.70 | -15.56 | EUR 600 / GBP 520 | [ATL-LHR](https://flightmilecalculator.com/routes/atl-to-lhr/) |
| `DFW-LHR` | 7,644.97 | 4,750.36 | -17.60 | EUR 600 / GBP 520 | [DFW-LHR](https://flightmilecalculator.com/routes/dfw-to-lhr/) |
| `YYZ-LHR` | 5,723.53 | 3,556.44 | -16.33 | EUR 600 / GBP 520 | [YYZ-LHR](https://flightmilecalculator.com/routes/yyz-to-lhr/) |
| `JFK-CDG` | 5,849.81 | 3,634.90 | -15.66 | EUR 600 / GBP 520 | [JFK-CDG](https://flightmilecalculator.com/routes/jfk-to-cdg/) |
| `JFK-AMS` | 5,863.40 | 3,643.34 | -15.81 | EUR 600 / GBP 520 | [JFK-AMS](https://flightmilecalculator.com/routes/jfk-to-ams/) |
| `JFK-FCO` | 6,884.00 | 4,277.52 | -17.54 | EUR 600 / GBP 520 | [JFK-FCO](https://flightmilecalculator.com/routes/jfk-to-fco/) |
| `IAD-FRA` | 6,567.32 | 4,080.74 | -17.15 | EUR 600 / GBP 520 | [IAD-FRA](https://flightmilecalculator.com/routes/iad-to-fra/) |
| `BOS-DUB` | 4,816.76 | 2,993.00 | -13.22 | EUR 600 / GBP 520 | [BOS-DUB](https://flightmilecalculator.com/routes/bos-to-dub/) |
| `LHR-DXB` | 5,505.27 | 3,420.82 | -6.78 | EUR 600 / GBP 520 | [LHR-DXB](https://flightmilecalculator.com/routes/lhr-to-dxb/) |
| `LHR-SIN` | 10,887.78 | 6,765.35 | -4.62 | EUR 600 / GBP 520 | [LHR-SIN](https://flightmilecalculator.com/routes/lhr-to-sin/) |
| `LHR-CAI` | 3,535.74 | 2,197.01 | -2.84 | EUR 600 / GBP 520 | [EU261 Guide](https://flightmilecalculator.com/guides/eu261-flight-distance-compensation/) |

*Note: Technical distance reference only; verify claim eligibility directly with the airline, national enforcement body, or UK CAA.*
