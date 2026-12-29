// Package flightmilesgeodesic computes zero-dependency WGS-84 Vincenty
// great-circle flight distances (statute miles, kilometers, nautical miles),
// initial true bearing, estimated commercial jet block time, multi-leg stopover
// detour, and statutory EU261 / UK261 flight delay compensation distance tiers.
//
// It is the pure-Go companion to the JavaScript module powering MileArc:
//   - Interactive calculator (4,080+ airports): https://flightmilecalculator.com/
//   - EU261 / UK261 distance guide: https://flightmilecalculator.com/guides/eu261-flight-distance-compensation/
//   - Free no-key REST API: https://flightmilecalculator.com/api/
//   - Remote MCP server: https://flightmilecalculator.com/mcp/
//   - Batch CSV calculator: https://flightmilecalculator.com/batch-calculator/
//   - Permanent benchmark CSV (MIT, Zenodo DOI 10.5281/zenodo.25741259): https://zenodo.org/records/25741259
//   - Documentation: https://flight-miles-geodesic.readthedocs.io/en/latest/
//
// Across a reproducible 72-route OurAirports benchmark, spherical Haversine
// (R = 6,371 km) exhibits a mean absolute error of 7.65 km (0.1785%), peaking
// at -20.89 km on LAX-ICN and +0.3060% (+20.05 km) on MIA-GRU. On connecting
// journeys booked on a single ticket (ECJ Case C-559/16, Bossen v Brussels
// Airlines), pass the direct origin-to-final-destination distance to
// ClassifyEU261Band rather than the sum of individual flight legs.
package flightmilesgeodesic
