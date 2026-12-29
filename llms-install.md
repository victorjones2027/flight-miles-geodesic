# Installing MileArc Flight Miles & Aircraft Range MCP in Cline

MileArc provides a **free, read-only, zero-key remote MCP server** over Streamable HTTP covering 4,080+ scheduled commercial airports (OurAirports public domain), WGS-84 Vincenty great-circle flight distances, block flight time, ICAO v13.1 proxy CO2 emissions, aircraft range estimates, and EU261/UK261 statutory distance tiers.

## Server Details

- **Server Name**: `milearc-flight-miles`
- **Transport**: Streamable HTTP (`streamableHttp`)
- **Endpoint**: `https://flightmilecalculator.com/api/mcp`
- **Authentication**: None required (zero API key, zero signup)
- **Official MCP Registry**: `com.flightmilecalculator/milearc` (`status: active`)
- **Docs**: https://flightmilecalculator.com/mcp/
- **Repository (MIT)**: https://github.com/victorjones2027/flight-miles-geodesic
- **npm (`v1.2.0`)**: https://www.npmjs.com/package/flight-miles-geodesic
- **Go docs (`pkg.go.dev`)**: https://pkg.go.dev/github.com/victorjones2027/flight-miles-geodesic@v1.2.0
- **Benchmark Dataset (Zenodo DOI `10.5281/zenodo.25741259`)**: https://zenodo.org/records/25741259

## Cline `cline_mcp_settings.json` Configuration

Add the following entry under `mcpServers` in Cline's MCP settings file (no environment variables, no local runtime, and no dependencies required):

```json
{
  "mcpServers": {
    "milearc-flight-miles": {
      "url": "https://flightmilecalculator.com/api/mcp",
      "type": "streamableHttp",
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

## Available Read-Only Tools (`tools/list`)

1. **`calculate_flight_distance`**: Compute deterministic WGS-84 Vincenty distance (`mi`, `km`, `nm`), initial/final true bearing, estimated block time, ICAO v13.1 proxy CO2, and EU261/UK261 tiers for single- or multi-leg routes.
2. **`find_nearest_airports`**: Locate the nearest scheduled commercial airports given latitude/longitude coordinates.
3. **`check_aircraft_range`**: Estimate whether a commercial or business jet type covers a route within its published still-air range (including an 8% reserve buffer).

## Quick Verification

Test the endpoint directly via `curl` before adding it to Cline:

```bash
curl -sS -X POST https://flightmilecalculator.com/api/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

Or test the companion zero-key REST API:

```bash
curl "https://flightmilecalculator.com/api/distance?from=JFK&to=LHR"
```
