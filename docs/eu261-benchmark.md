# EU261 & WGS-84 vs Haversine Benchmark (2026)

This benchmark compares the WGS-84 Vincenty inverse ellipsoidal solver against the mean-sphere Haversine formula (`R = 3,958.7613 mi` / `6,371.0088 km`) across **72 real scheduled airline routes** built from public-domain OurAirports coordinates (4,080 scheduled airports, snapshot `2026-12-16`).

- **Permanent DOI Archive (Zenodo)**: [https://zenodo.org/records/25741259](https://zenodo.org/records/25741259) (`10.5281/zenodo.25741259`)
- **EU261 Compensation Guide**: [MileArc EU261 Distance Guide](https://flightmilecalculator.com/guides/eu261-flight-distance-compensation/)
- **Interactive Calculator**: [MileArc Flight Miles Calculator](https://flightmilecalculator.com/)
- **Live HTTP API**: [https://flightmilecalculator.com/api/](https://flightmilecalculator.com/api/)

## Visual Summary

![WGS-84 Vincenty vs Spherical Haversine Error](assets/chart-wgs84-vs-haversine.png)

![EU261 and UK261 Statutory Distance Tiers 2027](assets/chart-eu261-bands-2027.png)

![MileArc Zero-Dependency API and MCP Architecture](assets/chart-milearc-api-mcp.png)

## Summary Metrics (72 Routes)

| Metric | Value |
| :--- | :--- |
| Total benchmark routes | 72 |
| Shortest route | `MIA-FLL` (`33.58 km`) |
| Longest route | `SFO-SIN` (`13,592.98 km`) |
| Mean absolute Haversine error | `7.65 km` (`0.1785%`) |
| Largest absolute error | `LAX-ICN` (`-20.89 km`, `-0.2165%`) |
| Largest relative % error | `MIA-GRU` (`+20.05 km`, `+0.3060%`) |
| Short-haul (`<= 1,500 km`) | 22 routes |
| Medium-haul (`1,500-3,500 km`) | 11 routes |
| Intra-EU (`> 1,500 km`, capped EUR 400) | 2 routes |
| Long-haul (`> 3,500 km`) | 37 routes |

## Statutory Distance Tiers (EC 261/2004 & UK261)

| Great-Circle Distance | EU261 (EUR) | UK261 (GBP) | Notes |
| :--- | ---: | ---: | :--- |
| `<= 1,500 km` | EUR 250 | GBP 220 | Short-haul |
| `1,500-3,500 km` (or intra-EU `> 1,500 km`) | EUR 400 | GBP 350 | Medium-haul / intra-EU cap |
| `> 3,500 km` (non-intra-EU) | EUR 600 | GBP 520 | Reduced 50% for 3-4h arrival delay |

For connecting flights on one booking (ECJ Case C-559/16), statutory distance is measured directly between the initial origin and final destination rather than summing individual legs.

## Exact Sample Rows (from 72-Route CSV)

| Route | WGS-84 km | Haversine km | Error km (%) | Statutory Tier | Reference Page |
| :--- | ---: | ---: | ---: | :--- | :--- |
| `MIA-FLL` | 33.58 | 33.67 | +0.09 (+0.2776%) | EUR 250 / GBP 220 | [Airport Distance Tool](https://flightmilecalculator.com/airport-distance-calculator/) |
| `LHR-MAD` | 1243.44 | 1243.78 | +0.35 (+0.0278%) | EUR 250 / GBP 220 | [EU261 Guide](https://flightmilecalculator.com/guides/eu261-flight-distance-compensation/) |
| `LHR-FCO` | 1445.72 | 1444.08 | -1.63 (-0.1130%) | EUR 250 / GBP 220 | [EU261 Guide](https://flightmilecalculator.com/guides/eu261-flight-distance-compensation/) |
| `LHR-LIS` | 1564.13 | 1564.01 | -0.12 (-0.0075%) | EUR 400 / GBP 350 | [EU261 Guide](https://flightmilecalculator.com/guides/eu261-flight-distance-compensation/) |
| `LHR-ATH` | 2430.21 | 2426.65 | -3.55 (-0.1462%) | EUR 400 / GBP 350 | [EU261 Guide](https://flightmilecalculator.com/guides/eu261-flight-distance-compensation/) |
| `LHR-CAI` | 3535.74 | 3532.90 | -2.84 (-0.0802%) | EUR 600 / GBP 520 | [EU261 Guide](https://flightmilecalculator.com/guides/eu261-flight-distance-compensation/) |
| `LHR-TLV` | 3593.01 | 3588.59 | -4.43 (-0.1232%) | EUR 600 / GBP 520 | [EU261 Guide](https://flightmilecalculator.com/guides/eu261-flight-distance-compensation/) |
| `JFK-LHR` | 5554.73 | 5539.84 | -14.89 (-0.2680%) | EUR 600 / GBP 520 | [JFK-LHR](https://flightmilecalculator.com/routes/jfk-to-lhr/) |
| `MIA-GRU` | 6553.54 | 6573.59 | +20.05 (+0.3060%) | EUR 600 / GBP 520 | [Airport Distance Tool](https://flightmilecalculator.com/airport-distance-calculator/) |
| `LAX-NRT` | 8772.31 | 8753.38 | -18.93 (-0.2158%) | EUR 600 / GBP 520 | [LAX-NRT](https://flightmilecalculator.com/routes/lax-to-nrt/) |
| `LAX-ICN` | 9646.37 | 9625.49 | -20.89 (-0.2165%) | EUR 600 / GBP 520 | [Airport Distance Tool](https://flightmilecalculator.com/airport-distance-calculator/) |
| `SFO-SIN` | 13592.98 | 13581.52 | -11.46 (-0.0843%) | EUR 600 / GBP 520 | [SFO-SIN](https://flightmilecalculator.com/routes/sfo-to-sin/) |

All numbers above match the attached `flight-miles-wgs84-eu261-benchmark-2026.csv` archived under Zenodo DOI [10.5281/zenodo.25741259](https://zenodo.org/records/25741259). This documentation is strictly for engineering benchmarking and is not legal advice.
