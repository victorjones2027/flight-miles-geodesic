/**
 * flight-miles-geodesic — Zero-dependency WGS-84 Vincenty great-circle flight
 * distance (mi / km / nm), initial true bearing, block flight time, and
 * EU261 / UK261 statutory distance tier calculator.
 *
 * Powers MileArc: https://flightmilecalculator.com/
 * License: MIT
 */

const WGS84_A = 6378137.0;
const WGS84_F = 1 / 298.257223563;
const WGS84_B = (1 - WGS84_F) * WGS84_A;
const EARTH_RADIUS_MILES = 3958.7613;
const METERS_PER_MILE = 1609.344;
const METERS_PER_NM = 1852.0;
const KM_PER_MILE = 1.609344;
const NM_PER_MILE = 0.86897624;
const COMPASS_8 = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

const toRad = (deg) => (deg * Math.PI) / 180;
const toDeg = (rad) => (rad * 180) / Math.PI;

export function formatBearing(deg) {
  const norm = ((Math.round(deg) % 360) + 360) % 360;
  const dir = COMPASS_8[Math.round(norm / 45) % 8];
  return `${String(norm).padStart(3, '0')}° ${dir}`;
}

export function haversineMiles(lat1, lon1, lat2, lon2) {
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return EARTH_RADIUS_MILES * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function vincentyGeodesic(lat1, lon1, lat2, lon2) {
  if (Math.abs(lat1 - lat2) < 1e-9 && Math.abs(lon1 - lon2) < 1e-9) {
    return { miles: 0, km: 0, nm: 0, initialBearingDeg: 0, bearingText: '000° N', model: 'WGS-84 Vincenty' };
  }
  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);
  const L = toRad(lon2 - lon1);
  const U1 = Math.atan((1 - WGS84_F) * Math.tan(phi1));
  const U2 = Math.atan((1 - WGS84_F) * Math.tan(phi2));
  const sinU1 = Math.sin(U1);
  const cosU1 = Math.cos(U1);
  const sinU2 = Math.sin(U2);
  const cosU2 = Math.cos(U2);

  let lambda = L;
  let lambdaP = 2 * Math.PI;
  let iter = 100;
  let sinSigma = 0;
  let cosSigma = 0;
  let sigma = 0;
  let sinAlpha = 0;
  let cosSqAlpha = 0;
  let cos2SigmaM = 0;

  while (Math.abs(lambda - lambdaP) > 1e-12 && --iter > 0) {
    const sinLambda = Math.sin(lambda);
    const cosLambda = Math.cos(lambda);
    sinSigma = Math.sqrt(
      (cosU2 * sinLambda) ** 2 + (cosU1 * sinU2 - sinU1 * cosU2 * cosLambda) ** 2
    );
    if (sinSigma === 0) break;
    cosSigma = sinU1 * sinU2 + cosU1 * cosU2 * cosLambda;
    sigma = Math.atan2(sinSigma, cosSigma);
    sinAlpha = (cosU1 * cosU2 * sinLambda) / sinSigma;
    cosSqAlpha = 1 - sinAlpha * sinAlpha;
    cos2SigmaM = cosSqAlpha !== 0 ? cosSigma - (2 * sinU1 * sinU2) / cosSqAlpha : 0;
    const C = (WGS84_F / 16) * cosSqAlpha * (4 + WGS84_F * (4 - 3 * cosSqAlpha));
    lambdaP = lambda;
    lambda =
      L +
      (1 - C) *
        WGS84_F *
        sinAlpha *
        (sigma + C * sinSigma * (cos2SigmaM + C * cosSigma * (-1 + 2 * cos2SigmaM * cos2SigmaM)));
  }

  if (iter === 0 || !Number.isFinite(sigma)) {
    const miles = haversineMiles(lat1, lon1, lat2, lon2);
    const y = Math.sin(L) * Math.cos(phi2);
    const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(L);
    const brg = ((toDeg(Math.atan2(y, x)) % 360) + 360) % 360;
    return {
      miles,
      km: miles * KM_PER_MILE,
      nm: miles * NM_PER_MILE,
      initialBearingDeg: brg,
      bearingText: formatBearing(brg),
      model: 'Sphere fallback'
    };
  }

  const uSq = (cosSqAlpha * (WGS84_A ** 2 - WGS84_B ** 2)) / (WGS84_B ** 2);
  const A = 1 + (uSq / 16384) * (4096 + uSq * (-768 + uSq * (320 - 175 * uSq)));
  const B = (uSq / 1024) * (256 + uSq * (-128 + uSq * (74 - 47 * uSq)));
  const deltaSigma =
    B *
    sinSigma *
    (cos2SigmaM +
      (B / 4) *
        (cosSigma * (-1 + 2 * cos2SigmaM ** 2) -
          (B / 6) * cos2SigmaM * (-3 + 4 * sinSigma ** 2) * (-3 + 4 * cos2SigmaM ** 2)));

  const meters = WGS84_B * A * (sigma - deltaSigma);
  const fwdAz = Math.atan2(cosU2 * Math.sin(lambda), cosU1 * sinU2 - sinU1 * cosU2 * Math.cos(lambda));
  const brg = ((toDeg(fwdAz) % 360) + 360) % 360;

  return {
    miles: meters / METERS_PER_MILE,
    km: meters / 1000,
    nm: meters / METERS_PER_NM,
    initialBearingDeg: brg,
    bearingText: formatBearing(brg),
    model: 'WGS-84 Vincenty'
  };
}

export function estimateBlockMinutes(miles) {
  if (miles <= 0) return 0;
  if (miles < 350) return Math.round(32 + (miles / 410) * 60);
  if (miles < 1200) return Math.round(30 + (miles / 495) * 60);
  if (miles < 3500) return Math.round(28 + (miles / 535) * 60);
  return Math.round(30 + (miles / 550) * 60);
}

/**
 * Classifies statutory EU261 (EC 261/2004) & UK261 (UK CAA) distance tiers.
 * For connecting journeys on one booking (ECJ Case C-559/16), pass direct
 * origin-to-final-destination great-circle km rather than the sum of legs.
 */
export function classifyEu261Band(directKm, { intraEu = false } = {}) {
  const km = Math.round(directKm);
  if (km <= 1500) {
    return { km, band: 'Short-haul <= 1,500 km', eu261Eur: 250, uk261Gbp: 220 };
  }
  if (intraEu) {
    return {
      km,
      band: 'Intra-EU > 1,500 km (capped)',
      eu261Eur: 400,
      uk261Gbp: km <= 3500 ? 350 : 520
    };
  }
  if (km <= 3500) {
    return { km, band: 'Medium-haul 1,500-3,500 km', eu261Eur: 400, uk261Gbp: 350 };
  }
  return {
    km,
    band: 'Long-haul > 3,500 km',
    eu261Eur: 600,
    uk261Gbp: 520,
    rerouted3to4hNote: 'Reduced 50% (€300 / £260) for 3-4h arrival delay'
  };
}

export function computeRoute(stops) {
  if (!Array.isArray(stops) || stops.length < 2) {
    throw new Error('Provide at least two stops with { lat, lon }');
  }
  const legs = [];
  let totalMiles = 0;
  let totalKm = 0;
  let totalNm = 0;
  let totalMinutes = 0;

  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    const g = vincentyGeodesic(a.lat, a.lon, b.lat, b.lon);
    const minutes = estimateBlockMinutes(g.miles);
    legs.push({
      from: a.code || `S${i + 1}`,
      to: b.code || `S${i + 2}`,
      miles: Math.round(g.miles),
      km: Math.round(g.km),
      nm: Math.round(g.nm),
      bearingText: g.bearingText,
      blockMinutes: minutes
    });
    totalMiles += g.miles;
    totalKm += g.km;
    totalNm += g.nm;
    totalMinutes += minutes;
  }

  const direct = vincentyGeodesic(
    stops[0].lat,
    stops[0].lon,
    stops[stops.length - 1].lat,
    stops[stops.length - 1].lon
  );

  return {
    legs,
    totalMiles: Math.round(totalMiles),
    totalKm: Math.round(totalKm),
    totalNm: Math.round(totalNm),
    totalBlockMinutes: totalMinutes,
    directOriginToDestKm: Math.round(direct.km),
    detourMiles: Math.max(0, Math.round(totalMiles - direct.miles))
  };
}
