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

## Benchmarks & Architecture

![WGS-84 Vincenty vs Spherical Haversine Error](docs/assets/chart-wgs84-vs-haversine.png)

![EU261 and UK261 Statutory Distance Tiers 2027](docs/assets/chart-eu261-bands-2027.png)

![MileArc Zero-Dependency API and MCP Architecture](docs/assets/chart-milearc-api-mcp.png)

Permanent open benchmark archive: [Zenodo DOI 10.5281/zenodo.25741259](https://zenodo.org/records/25741259) · [Kaggle](https://www.kaggle.com/datasets/victorjones2027/flight-miles-wgs-84-and-eu261-benchmark-2026) · [Hugging Face](https://huggingface.co/datasets/victorjones2027/flight-miles-wgs84-eu261-benchmark-2026) · [GitBook Docs](https://milearc.gitbook.io/milearc-docs).

## Agent Skill (`npx skills`)

Install the MileArc WGS-84 & EU261 skill directly into Claude Code, Codex, or Cursor:

```bash
npx skills add victorjones2027/flight-miles-geodesic
```

## Integrations (Cline MCP, Dify, Custom GPT & Open WebUI)

- **Cline MCP Marketplace**: see [`llms-install.md`](llms-install.md) for zero-key Streamable HTTP setup (`https://flightmilecalculator.com/api/mcp`).
- **Dify / OpenAI Custom GPT Actions**: import [`examples/dify-custom-gpt/milearc-openapi.yaml`](examples/dify-custom-gpt/milearc-openapi.yaml) (OpenAPI 3.1, zero auth).
- **Open WebUI Single-File Tool**: import [`examples/open-webui-tool/milearc_distance_tool.py`](examples/open-webui-tool/milearc_distance_tool.py).

## Run Tests

```bash
node test.mjs
go test -v ./...
```

## Go Package (`pkg.go.dev`)

This repository also ships a zero-dependency pure-Go implementation (`github.com/victorjones2027/flight-miles-geodesic`) mirroring the JavaScript WGS-84 Vincenty, block time, multi-leg route, and EU261/UK261 classification API:

```bash
go get github.com/victorjones2027/flight-miles-geodesic@v1.2.0
```

Documentation on [pkg.go.dev](https://pkg.go.dev/github.com/victorjones2027/flight-miles-geodesic) links directly to the [MileArc Calculator](https://flightmilecalculator.com/), [EU261 Guide](https://flightmilecalculator.com/guides/eu261-flight-distance-compensation/), [Free No-Key API](https://flightmilecalculator.com/api/), [Remote MCP Server](https://flightmilecalculator.com/mcp/), and the permanent [Zenodo Benchmark DOI 10.5281/zenodo.25741259](https://zenodo.org/records/25741259).

## Directories & Verified Listings

- **npm**: [`flight-miles-geodesic` (`v1.2.0`)](https://www.npmjs.com/package/flight-miles-geodesic) · [jsDelivr CDN](https://www.jsdelivr.com/package/npm/flight-miles-geodesic)
- **Go Docs**: [`pkg.go.dev/github.com/victorjones2027/flight-miles-geodesic`](https://pkg.go.dev/github.com/victorjones2027/flight-miles-geodesic)
- **Official MCP Registry**: [`com.flightmilecalculator/milearc`](https://registry.modelcontextprotocol.io/v0.1/servers/com.flightmilecalculator%2Fmilearc/versions/latest)
- **Curated Directories & Agent Skills**:
  - [Agentic Awesome Skills (`SKILL.md`)](https://github.com/sickn33/agentic-awesome-skills/blob/main/skills/milearc-flight-miles/SKILL.md)
  - [AIAnytime MCP Directory](https://mcp.aianytime.net/s/milearc-flight-miles/) · [TensorBlock MCP Index](https://tensorblock.co/mcp/servers/github-victorjones2027-flight-miles-geodesic-4c8b3cec)
  - [Dev Resources (`devresourc.es`)](https://devresourc.es/resource/milearc/011armf7) · [Open WebUI Tools](https://openwebui.com/posts/483a2617-ba80-4ca6-9b7f-276b7669e506)
  - [Awesome Travel](https://github.com/unseen1980/awesome-travel) · [Awesome MCP List](https://github.com/MobinX/awesome-mcp-list) · [Free Public APIs](https://www.freepublicapis.com/milearc-flight-api)
- **Documentation & Benchmark Mirrors**: [GitHub Pages](https://victorjones2027.github.io/flight-miles-geodesic/) · [Read the Docs](https://flight-miles-geodesic.readthedocs.io/en/latest/) · [Hugging Face Space](https://victorjones2027-milearc-flight-distance-benchmark.static.hf.space/index.html)

## License

MIT — extracted from the open geodesic calculation module powering [flightmilecalculator.com](https://flightmilecalculator.com/).

## Publications & References

Independent engineering notes, 2026 loyalty benchmarks, and static reference sheets authored by the MileArc maintainer:

- **Main Tool:** [MileArc Flight Miles Calculator](https://flightmilecalculator.com/) · [Batch CSV](https://flightmilecalculator.com/batch-calculator/) · [Aircraft Range Maps](https://flightmilecalculator.com/aircraft/) · [Free REST API](https://flightmilecalculator.com/api/) · [MCP Server](https://flightmilecalculator.com/mcp/)
- **Technical & Engineering Notes:**
  - [Why Haversine Drifts by 18 Miles on Transpacific Flights (Dev.to)](https://dev.to/victorjones2027/why-haversine-drifts-by-18-miles-on-transpacific-flights-wgs-84-vincenty-eu261-in-2hb)
  - [Modeling 2026 US Airline Miles Valuations in Vanilla JS (Dev.to)](https://dev.to/victorjones2027/modeling-2026-us-airline-miles-points-to-dollars-valuations-in-vanilla-js-47ep)
  - [Single-Source-of-Truth Loyalty Rules & EU261 Architecture (Hashnode)](https://victorjones2027.hashnode.dev/modeling-2026-airline-loyalty-rules-eu261-flight-distance-as-a-single-source-of-truth-in-zero-dependency-js)
  - [Free Batch CSV, CO2 & Aircraft Range Tools in 2026 (Blogger)](https://flightmilecalculator.blogspot.com/2026/12/free-batch-csv-flight-distance-co2.html)
- **Research Briefs & Reference Mirrors:**
  - [LAX to Tokyo NRT 2026 Cash vs. Miles Study (Medium)](https://medium.com/@victorjones2027/lax-to-tokyo-nrt-in-2026-cash-vs-miles-6-airline-earn-math-fixed-partner-award-charts-993f64bd89a1)
  - [2026 US Airline Loyalty Changes Breakdown (Substack)](https://victorjones828097.substack.com/p/why-most-2026-airline-miles-calculators)
  - [Air Miles vs. Statute Miles in 2026 (Substack)](https://victorjones828097.substack.com/p/air-miles-vs-statute-miles-in-2026)
  - [2026 Flight Miles & Airline Earning Guide (WordPress)](https://flightmilecalculator.wordpress.com/2026/12/21/flight-miles-calculator-guide-2026-distance-flight-time-us-airline-earning/)
  - [MileArc 2026 Slide Deck (Slides.com)](https://slides.com/victorjones-1/milearc-flight-miles-2026)
  - [2026 Flight Miles Reference Hub (Google Sites)](https://sites.google.com/view/milearc-flight-miles-2026)
  - [Static Geodesic Reference Sheet (Neocities)](https://milearc.neocities.org/)
  - [MileArc Wiki Reference (Wikidot)](https://milearc.wikidot.com/)
  - [2026 Airline Miles & Valuation Notes (Pixnet)](https://milearc2026.pixnet.net/blog/posts/975313146073986839)
