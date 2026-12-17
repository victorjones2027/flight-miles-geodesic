# flight-miles-geodesic

Zero-dependency JavaScript (ESM) library for computing aviation **WGS-84 Vincenty great-circle flight distance** (statute miles, kilometers, nautical miles), initial true bearing, estimated block flight time, multi-leg stopover detour, and **EU261 / UK261** flight delay compensation distance tiers.

> **Live Web Calculator:** Try the interactive 4,080-airport great-circle map, 2026 airline mileage earning comparison, fixed partner award charts, and EU261/UK261 distance lookup at **[MileArc — Flight Miles Calculator](https://flightmilecalculator.com/)** (and the dedicated **[EU261 & UK261 Distance Calculator](https://flightmilecalculator.com/guides/eu261-flight-distance-compensation/)**).

## Features

- **WGS-84 Vincenty inverse geodesic** with automatic spherical Haversine fallback for near-antipodal pairs (avoids the 10–18 mile drift of spherical-only approximations on transoceanic routes).
- **Multi-unit output**: statute miles (`mi`), kilometers (`km`), nautical miles (`nm`), and compass initial true bearing (e.g., `306° NW`).
- **Commercial jet block time proxy**: tiered cruise speeds plus taxi/climb/descent buffer.
- **EU261 & UK261 distance classifier**: supports EC 261/2004 (`€250 / €400 / €600`, including the intra-EU `>1,500 km` €400 cap) and UK261 (`£220 / £350 / £520`), plus direct origin-to-final-destination distance on connecting itineraries per **ECJ Case C-559/16** (*Bossen v Brussels Airlines*).
- **Zero dependencies**: runs cleanly in Node.js 18+ and modern browsers.

## Usage

```js
import {
  vincentyGeodesic,
  estimateBlockMinutes,
  classifyEu261Band,
  computeRoute
} from './index.js';

// Nonstop LAX -> NRT
const geo = vincentyGeodesic(33.942501, -118.407997, 35.764702, 140.386002);
console.log(Math.round(geo.miles), 'mi ·', Math.round(geo.nm), 'nm ·', geo.bearingText);
// => 5451 mi · 4737 nm · 306° NW

// Connecting journey EDI -> LHR -> JFK (ECJ C-559/16 uses direct origin-to-destination km)
const trip = computeRoute([
  { code: 'EDI', lat: 55.950145, lon: -3.372288 },
  { code: 'LHR', lat: 51.4706, lon: -0.461941 },
  { code: 'JFK', lat: 40.639447, lon: -73.779317 }
]);
console.log(trip.totalKm, 'km flown vs.', trip.directOriginToDestKm, 'km direct');
console.log(classifyEu261Band(trip.directOriginToDestKm));
// => { km: 5239, band: 'Long-haul > 3,500 km', eu261Eur: 600, uk261Gbp: 520, ... }
```

## Run Tests

```bash
node test.mjs
```

## License

MIT — extracted from the open geodesic calculation module powering [flightmilecalculator.com](https://flightmilecalculator.com/).
