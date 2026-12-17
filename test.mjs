import assert from 'node:assert/strict';
import {
  vincentyGeodesic,
  estimateBlockMinutes,
  classifyEu261Band,
  computeRoute
} from './index.js';

// 1. LAX -> NRT (WGS-84 Vincenty benchmark: 5,451 mi / 4,737 nm / 306 deg NW)
const laxNrt = vincentyGeodesic(33.942501, -118.407997, 35.764702, 140.386002);
assert.equal(Math.round(laxNrt.miles), 5451);
assert.equal(Math.round(laxNrt.nm), 4737);
assert.match(laxNrt.bearingText, /^306° NW$/);
assert.ok(estimateBlockMinutes(laxNrt.miles) > 600);

// 2. EU261 / UK261 distance tiers (including intra-EU >3,500 km cap)
const lhrCdg = vincentyGeodesic(51.4706, -0.461941, 49.012798, 2.55);
assert.equal(classifyEu261Band(lhrCdg.km).eu261Eur, 250);
assert.equal(classifyEu261Band(lhrCdg.km).uk261Gbp, 220);

const cdgRun = vincentyGeodesic(49.012798, 2.55, -20.8871, 55.5103);
assert.equal(classifyEu261Band(cdgRun.km, { intraEu: true }).eu261Eur, 400);

// 3. Connecting flight direct distance (ECJ Case C-559/16): EDI -> LHR -> JFK
const route = computeRoute([
  { code: 'EDI', lat: 55.950145, lon: -3.372288 },
  { code: 'LHR', lat: 51.4706, lon: -0.461941 },
  { code: 'JFK', lat: 40.639447, lon: -73.779317 }
]);
assert.equal(route.legs.length, 2);
assert.ok(route.directOriginToDestKm < route.totalKm);
assert.equal(classifyEu261Band(route.directOriginToDestKm).uk261Gbp, 520);

console.log('All flight-miles-geodesic tests passed:', {
  laxNrtMiles: Math.round(laxNrt.miles),
  laxNrtBearing: laxNrt.bearingText,
  ediLhrJfkFlownKm: route.totalKm,
  ediLhrJfkDirectKm: route.directOriginToDestKm
});
