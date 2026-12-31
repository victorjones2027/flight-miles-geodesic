# MileArc Flight Miles Geodesic

Zero-dependency JavaScript (ESM) library for WGS-84 ellipsoidal Vincenty great-circle flight distance (`mi`, `km`, `nm`), initial true bearing, estimated block flight time, and statutory EU261 / UK261 distance tiers.

- **License**: MIT
- **Live Calculator**: MileArc Flight Miles Calculator
- **Airport Distance Tool**: Airport Distance Calculator
- **Flight Map Maker**: CSV-to-SVG/PNG Flight Map Maker
- **Free No-Key JSON API**: MileArc Aviation Distance API
- **Remote MCP Server**: MileArc MCP Server
- **GitBook Docs**: [MileArc Documentation](https://milearc.gitbook.io/milearc-docs)
- **npm Package**: [flight-miles-geodesic](https://www.npmjs.com/package/flight-miles-geodesic)
- **Source Repository**: [github.com/victorjones2027/flight-miles-geodesic](https://github.com/victorjones2027/flight-miles-geodesic)

## Open Benchmark & Dataset Mirrors

The reproducible 72-route WGS-84 Vincenty vs spherical Haversine & EU261 benchmark dataset (derived from public-domain OurAirports coordinates) is archived on:

- **Zenodo (Permanent DOI)**: [10.5281/zenodo.25741259](https://zenodo.org/records/25741259)
- **Kaggle Dataset**: [Flight Miles WGS-84 & EU261 Benchmark (2026)](https://www.kaggle.com/datasets/victorjones2027/flight-miles-wgs-84-and-eu261-benchmark-2026)
- **Hugging Face Dataset**: [flight-miles-wgs84-eu261-benchmark-2026](https://huggingface.co/datasets/victorjones2027/flight-miles-wgs84-eu261-benchmark-2026)

## Installation

```bash
npm install flight-miles-geodesic
```

## Quick Start

```javascript
import {
  vincentyGeodesic,
  haversineMiles,
  estimateBlockMinutes,
  classifyEu261Band,
  computeRoute
} from 'flight-miles-geodesic';

// LAX -> NRT
const laxNrt = vincentyGeodesic(33.942501, -118.407997, 35.764702, 140.386002);
console.log({
  miles: Math.round(laxNrt.miles),
  km: Math.round(laxNrt.km),
  nm: Math.round(laxNrt.nm),
  bearing: laxNrt.bearingText,
  blockMinutes: estimateBlockMinutes(laxNrt.miles)
});

// Connecting flight EU261/UK261 direct distance (ECJ Case C-559/16)
const route = computeRoute([
  { code: 'EDI', lat: 55.950145, lon: -3.372288 },
  { code: 'LHR', lat: 51.4706, lon: -0.461941 },
  { code: 'JFK', lat: 40.639447, lon: -73.779317 }
]);
console.log(classifyEu261Band(route.directOriginToDestKm));
```

## API Reference

- `vincentyGeodesic(lat1, lon1, lat2, lon2)` - Computes WGS-84 ellipsoidal distance in `miles`, `km`, `nm`, plus `initialBearingDeg`, `bearingText`, and `model`. Falls back to Haversine for near-antipodal non-convergence.
- `haversineMiles(lat1, lon1, lat2, lon2)` - Computes mean-sphere great-circle distance in statute miles (`R = 3,958.7613 mi`) for comparison.
- `estimateBlockMinutes(miles)` - Distance-bucket block flight time estimator.
- `classifyEu261Band(directKm, { intraEu })` - Returns statutory EU261 (EUR 250 / 400 / 600) and UK261 (GBP 220 / 350 / 520) tier metadata, honoring the intra-EU EUR 400 cap.
- `computeRoute(stops)` - Multi-leg itinerary calculator returning leg-by-leg totals, direct origin-to-destination km, and detour mileage.

See the [EU261 & WGS-84 Benchmark](eu261-benchmark.md) page for empirical error measurements across 72 scheduled commercial routes.

---

*Reference implementation and open benchmark archive: [flight-miles-geodesic on GitHub](https://github.com/victorjones2027/flight-miles-geodesic) · [MileArc](https://flightmilecalculator.com/) · [Zenodo DOI](https://zenodo.org/records/25741259).*
