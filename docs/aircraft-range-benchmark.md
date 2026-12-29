# Aircraft Range Benchmark: Boeing 787-9 vs. Airbus A350-900 vs. A350-1000

Manufacturers quote maximum aircraft range in calm still air under ideal payload conditions. Real airline route planning budgets roughly an **8% usable reserve buffer** below brochure range for headwinds, ETOPS routing deviations, and mandatory fuel reserves.

- **Interactive Aircraft Range Maps**: [MileArc Aircraft Fleet Hub](https://flightmilecalculator.com/aircraft/)
- **Flight Miles Calculator**: [MileArc Flight Miles Calculator](https://flightmilecalculator.com/)
- **Flight Time Estimator**: [Flight Time Calculator](https://flightmilecalculator.com/flight-time-calculator/)
- **Emissions Model**: [Flight CO2 Calculator](https://flightmilecalculator.com/flight-co2-calculator/)
- **Batch Route Auditing**: [Batch CSV Calculator](https://flightmilecalculator.com/batch-calculator/)
- **Free No-Key API & MCP**: [REST API](https://flightmilecalculator.com/api/) | [Remote MCP Server](https://flightmilecalculator.com/mcp/)
- **Open Libraries**: [npm flight-miles-geodesic@1.2.0](https://www.npmjs.com/package/flight-miles-geodesic) | [pkg.go.dev v1.2.0](https://pkg.go.dev/github.com/victorjones2027/flight-miles-geodesic@v1.2.0) | [Zenodo DOI 10.5281/zenodo.25741259](https://zenodo.org/records/25741259)

## Widebody Still-Air Range vs. Usable (-8% Reserve) Table

| Aircraft | Max Still-Air (nm) | Max (mi / km) | Usable (-8% Reserve) | Cruise | Interactive Map |
| :--- | ---: | ---: | ---: | :--- | :--- |
| Boeing 787-9 Dreamliner | 7,565 nm | 8,706 mi / 14,010 km | 6,960 nm | Mach 0.85 | [Boeing 787-9](https://flightmilecalculator.com/aircraft/boeing-787-9/) |
| Airbus A350-900 | 8,100 nm | 9,321 mi / 15,001 km | 7,452 nm | Mach 0.85 | [Airbus A350-900](https://flightmilecalculator.com/aircraft/airbus-a350-900/) |
| Airbus A350-1000 | 8,700 nm | 10,012 mi / 16,112 km | 8,004 nm | Mach 0.85 | [Airbus A350-1000](https://flightmilecalculator.com/aircraft/airbus-a350-1000/) |

*Note: Ultra-long-haul services such as SIN to JFK/EWR deploy the specialized A350-900ULR variant (up to 9,700 nm).*

## 10 Flagship Long-Haul Routes (100% CSV-Verified WGS-84)

Every figure below matches our permanent OurAirports 72-route benchmark CSV archived on Zenodo:

| Route | WGS-84 km | WGS-84 mi | Haversine Drift km | Fits -8% Reserve? | Route Page |
| :--- | ---: | ---: | ---: | :--- | :--- |
| `JFK-LHR` | 5,554.73 | 3,451.55 | -14.89 | 787-9, A350-900, A350-1000 | [JFK-LHR](https://flightmilecalculator.com/routes/jfk-to-lhr/) |
| `BOS-LHR` | 5,254.68 | 3,265.10 | -14.56 | 787-9, A350-900, A350-1000 | [BOS-LHR](https://flightmilecalculator.com/routes/bos-to-lhr/) |
| `ORD-LHR` | 6,361.55 | 3,952.89 | -17.67 | 787-9, A350-900, A350-1000 | [ORD-LHR](https://flightmilecalculator.com/routes/ord-to-lhr/) |
| `ATL-LHR` | 6,776.46 | 4,210.70 | -15.56 | 787-9, A350-900, A350-1000 | [ATL-LHR](https://flightmilecalculator.com/routes/atl-to-lhr/) |
| `DFW-LHR` | 7,644.97 | 4,750.36 | -17.60 | 787-9, A350-900, A350-1000 | [DFW-LHR](https://flightmilecalculator.com/routes/dfw-to-lhr/) |
| `YYZ-LHR` | 5,723.53 | 3,556.44 | -16.33 | 787-9, A350-900, A350-1000 | [YYZ-LHR](https://flightmilecalculator.com/routes/yyz-to-lhr/) |
| `JFK-CDG` | 5,849.81 | 3,634.90 | -15.66 | 787-9, A350-900, A350-1000 | [JFK-CDG](https://flightmilecalculator.com/routes/jfk-to-cdg/) |
| `IAD-FRA` | 6,567.32 | 4,080.74 | -17.15 | 787-9, A350-900, A350-1000 | [IAD-FRA](https://flightmilecalculator.com/routes/iad-to-fra/) |
| `LHR-SIN` | 10,887.78 | 6,765.35 | -4.62 | 787-9, A350-900, A350-1000 | [LHR-SIN](https://flightmilecalculator.com/routes/lhr-to-sin/) |
| `SFO-SIN` | 13,592.98 | 8,446.29 | -11.46 | A350-900, A350-1000 (tight on 787-9) | [SFO-SIN](https://flightmilecalculator.com/routes/sfo-to-sin/) |

Also compare narrowbody and business jet ranges interactively on [Airbus A321XLR](https://flightmilecalculator.com/aircraft/airbus-a321xlr/), [Gulfstream G700](https://flightmilecalculator.com/aircraft/gulfstream-g700/), and [Points vs. Cash Calculator](https://flightmilecalculator.com/points-vs-cash-calculator/).

*Note: Still-air range estimates are provided for route comparison only, not operational flight dispatch, winds-aloft, or payload planning.*
