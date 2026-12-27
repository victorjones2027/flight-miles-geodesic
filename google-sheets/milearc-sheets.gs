/**
 * MileArc Flight Distance, Flight Time & Scope 3 CO2 — Google Sheets Custom Functions
 * Zero dependencies, no API key required.
 * API Docs: https://flightmilecalculator.com/api/
 * Web Calculators:
 *   - Distance & Miles: https://flightmilecalculator.com/
 *   - Batch CSV Tool:   https://flightmilecalculator.com/batch-calculator/
 *   - CO2 Emissions:    https://flightmilecalculator.com/flight-co2-calculator/
 *
 * Usage:
 *   =MILEARC_DISTANCE("LAX", "NRT")              -> 5450.9 (statute miles)
 *   =MILEARC_DISTANCE("LAX", "NRT", "km")        -> 8772.3 (kilometers)
 *   =MILEARC_DISTANCE("LAX", "NRT", "nm")        -> 4736.7 (nautical miles)
 *   =MILEARC_FLIGHT_TIME("LAX", "NRT")           -> "10h 25m"
 *   =MILEARC_CO2("LAX", "NRT", "economy")        -> 434 (kg CO2 proxy)
 *   =MILEARC_CO2("LAX", "NRT", "business", "lb") -> 2870 (lbs CO2 proxy)
 */

const MILEARC_API_BASE_ = 'https://flightmilecalculator.com/api/distance';
const MILEARC_CACHE_TTL_SECONDS_ = 21600; // 6 hours (Apps Script max)

function fetchMileArcRoute_(fromIata, toIata, cabin, roundTrip) {
  const from = String(fromIata || '').trim().toUpperCase();
  const to = String(toIata || '').trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(from) || !/^[A-Z]{3}$/.test(to)) {
    throw new Error('Use 3-letter IATA airport codes, e.g. "LAX" and "NRT".');
  }
  const normalizedCabin = normalizeCabin_(cabin);
  const rtFlag = roundTrip === true || roundTrip === 1 || String(roundTrip).toLowerCase() === 'true' ? '1' : '0';
  const cacheKey = ['milearc', from, to, normalizedCabin, rtFlag].join('_');
  const cache = CacheService.getScriptCache();
  const cached = cache.get(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }
  const url = MILEARC_API_BASE_
    + '?from=' + encodeURIComponent(from)
    + '&to=' + encodeURIComponent(to)
    + '&cabin=' + encodeURIComponent(normalizedCabin)
    + (rtFlag === '1' ? '&rt=1' : '');
  const response = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  const status = response.getResponseCode();
  if (status !== 200) {
    throw new Error('MileArc API error (' + status + ') for ' + from + '-' + to);
  }
  const body = response.getContentText();
  const data = JSON.parse(body);
  try {
    cache.put(cacheKey, body, MILEARC_CACHE_TTL_SECONDS_);
  } catch (e) {
    // Skip caching if response exceeds quota.
  }
  return data;
}

function normalizeCabin_(cabin) {
  const raw = String(cabin || 'economy').trim().toLowerCase().replace(/[\s_-]+/g, '');
  if (raw === 'premium' || raw === 'premiumeconomy' || raw === 'pe' || raw === 'w') return 'premiumEconomy';
  if (raw === 'business' || raw === 'biz' || raw === 'j' || raw === 'c') return 'business';
  if (raw === 'first' || raw === 'f') return 'first';
  return 'economy';
}

/**
 * Great-circle WGS-84 Vincenty flight distance between two IATA airports.
 * @param {string} fromIata 3-letter departure IATA code (e.g. "LAX").
 * @param {string} toIata 3-letter arrival IATA code (e.g. "NRT").
 * @param {string=} unit "mi" (default), "km", or "nm".
 * @param {boolean=} roundTrip TRUE to double for round-trip distance.
 * @return {number} Flight distance rounded to 0.1.
 * @customfunction
 */
function MILEARC_DISTANCE(fromIata, toIata, unit, roundTrip) {
  const data = fetchMileArcRoute_(fromIata, toIata, 'economy', roundTrip);
  const u = String(unit || 'mi').trim().toLowerCase();
  if (u === 'km' || u === 'kilometers') return data.distance.kilometersExact;
  if (u === 'nm' || u === 'nautical') return data.distance.nauticalMilesExact;
  return data.distance.statuteMilesExact;
}

/**
 * Estimated block flight time between two IATA airports.
 * @param {string} fromIata 3-letter departure IATA code (e.g. "LAX").
 * @param {string} toIata 3-letter arrival IATA code (e.g. "NRT").
 * @param {boolean=} roundTrip TRUE to return combined round-trip time.
 * @return {string} Formatted flight time (e.g. "10h 25m").
 * @customfunction
 */
function MILEARC_FLIGHT_TIME(fromIata, toIata, roundTrip) {
  const data = fetchMileArcRoute_(fromIata, toIata, 'economy', roundTrip);
  return data.flightTime.estimatedFormatted;
}

/**
 * Estimated per-passenger flight CO2 proxy (ICAO Carbon Emissions Methodology v13.1 proxy).
 * @param {string} fromIata 3-letter departure IATA code (e.g. "LAX").
 * @param {string} toIata 3-letter arrival IATA code (e.g. "NRT").
 * @param {string=} cabin "economy" (default), "premiumEconomy", "business", or "first".
 * @param {string=} unit "kg" (default) or "lb".
 * @param {boolean=} roundTrip TRUE for round-trip emissions.
 * @return {number} Estimated CO2 emissions per passenger.
 * @customfunction
 */
function MILEARC_CO2(fromIata, toIata, cabin, unit, roundTrip) {
  const data = fetchMileArcRoute_(fromIata, toIata, cabin, roundTrip);
  const u = String(unit || 'kg').trim().toLowerCase();
  if (u === 'lb' || u === 'lbs' || u === 'pounds') return data.emissionsProxy.co2Lbs;
  return data.emissionsProxy.co2Kg;
}
