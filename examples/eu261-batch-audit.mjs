/**
 * Zero-dependency CLI example: batch-audit nonstop and single-ticket connecting
 * routes for WGS-84 Vincenty distance, spherical Haversine drift, and EU261 /
 * UK261 statutory compensation distance tiers (ECJ Case C-559/16).
 *
 * Run:
 *   node examples/eu261-batch-audit.mjs
 *
 * Live interactive tool: https://flightmilecalculator.com/guides/eu261-flight-distance-compensation/
 */

import {
  vincentyGeodesic,
  haversineMiles,
  computeRoute,
  classifyEu261Band
} from '../index.js';

const AIRPORTS = {
  LHR: { lat: 51.4706, lon: -0.461941 },
  FCO: { lat: 41.800278, lon: 12.238889 },
  LIS: { lat: 38.7813, lon: -9.13592 },
  ATH: { lat: 37.9364, lon: 23.9445 },
  CAI: { lat: 30.121901, lon: 31.4056 },
  TLV: { lat: 32.011398, lon: 34.8867 },
  JFK: { lat: 40.639447, lon: -73.779317 },
  EDI: { lat: 55.950145, lon: -3.372288 },
  ORD: { lat: 41.9786, lon: -87.9048 }
};

const SAMPLE_ITINERARIES = [
  { stops: ['LHR', 'FCO'], intraEu: false },
  { stops: ['LHR', 'LIS'], intraEu: false },
  { stops: ['LHR', 'ATH'], intraEu: true },
  { stops: ['LHR', 'CAI'], intraEu: false },
  { stops: ['LHR', 'TLV'], intraEu: false },
  { stops: ['ORD', 'LHR'], intraEu: false },
  { stops: ['EDI', 'LHR', 'JFK'], intraEu: false }
];

console.log('Itinerary,FlownKm,DirectKm,HaversineDriftKm,EU261_EUR,UK261_GBP,Band');
for (const item of SAMPLE_ITINERARIES) {
  const stopObjs = item.stops.map((code) => ({ code, ...AIRPORTS[code] }));
  const route = computeRoute(stopObjs);
  const first = stopObjs[0];
  const last = stopObjs[stopObjs.length - 1];
  const direct = vincentyGeodesic(first.lat, first.lon, last.lat, last.lon);
  const havKm = haversineMiles(first.lat, first.lon, last.lat, last.lon) * 1.609344;
  const driftKm = havKm - direct.km;
  const tier = classifyEu261Band(direct.km, { intraEu: item.intraEu });

  console.log([
    item.stops.join('-'),
    route.totalKm,
    direct.km.toFixed(2),
    driftKm.toFixed(2),
    tier.eu261Eur,
    tier.uk261Gbp,
    `"${tier.band}"`
  ].join(','));
}
