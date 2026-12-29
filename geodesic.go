package flightmilesgeodesic

import (
	"errors"
	"fmt"
	"math"
)

const (
	wgs84A           = 6378137.0
	wgs84F           = 1.0 / 298.257223563
	wgs84B           = (1.0 - wgs84F) * wgs84A
	earthRadiusMiles = 3958.7613
	metersPerMile    = 1609.344
	metersPerNM      = 1852.0
	kmPerMile        = 1.609344
	nmPerMile        = 0.86897624
)

var compass8 = [8]string{"N", "NE", "E", "SE", "S", "SW", "W", "NW"}

// GeodesicResult holds the inverse geodesic distance and initial true bearing.
type GeodesicResult struct {
	Miles             float64
	KM                float64
	NM                float64
	InitialBearingDeg float64
	BearingText       string
	Model             string
}

// EU261Band holds statutory EC 261/2004 and UK261 compensation tier details.
type EU261Band struct {
	KM                int
	Band              string
	EU261EUR          int
	UK261GBP          int
	Rerouted3to4hNote string
}

// Stop represents a geographic waypoint along a multi-leg itinerary.
type Stop struct {
	Code string
	Lat  float64
	Lon  float64
}

// LegResult summarizes one flight segment.
type LegResult struct {
	From         string
	To           string
	Miles        int
	KM           int
	NM           int
	BearingText  string
	BlockMinutes int
}

// RouteResult summarizes a multi-leg journey and its direct detour delta.
type RouteResult struct {
	Legs                 []LegResult
	TotalMiles           int
	TotalKM              int
	TotalNM              int
	TotalBlockMinutes    int
	DirectOriginToDestKM int
	DetourMiles          int
}

func toRad(deg float64) float64 { return deg * math.Pi / 180.0 }
func toDeg(rad float64) float64 { return rad * 180.0 / math.Pi }

// FormatBearing formats a bearing angle in degrees as a zero-padded 8-point compass string.
func FormatBearing(deg float64) string {
	norm := (int(math.Round(deg))%360 + 360) % 360
	dir := compass8[int(math.Round(float64(norm)/45.0))%8]
	return fmt.Sprintf("%03d deg %s", norm, dir)
}

// HaversineMiles computes spherical great-circle distance in statute miles.
func HaversineMiles(lat1, lon1, lat2, lon2 float64) float64 {
	dLat := toRad(lat2 - lat1)
	dLon := toRad(lon2 - lon1)
	sLat := math.Sin(dLat / 2.0)
	sLon := math.Sin(dLon / 2.0)
	a := sLat*sLat + math.Cos(toRad(lat1))*math.Cos(toRad(lat2))*sLon*sLon
	return earthRadiusMiles * 2.0 * math.Atan2(math.Sqrt(a), math.Sqrt(1.0-a))
}

// VincentyGeodesic computes WGS-84 ellipsoidal distance with spherical fallback
// for near-antipodal coordinate pairs.
func VincentyGeodesic(lat1, lon1, lat2, lon2 float64) GeodesicResult {
	if math.Abs(lat1-lat2) < 1e-9 && math.Abs(lon1-lon2) < 1e-9 {
		return GeodesicResult{BearingText: "000 deg N", Model: "WGS-84 Vincenty"}
	}

	phi1 := toRad(lat1)
	phi2 := toRad(lat2)
	L := toRad(lon2 - lon1)
	u1 := math.Atan((1.0 - wgs84F) * math.Tan(phi1))
	u2 := math.Atan((1.0 - wgs84F) * math.Tan(phi2))
	sinU1, cosU1 := math.Sin(u1), math.Cos(u1)
	sinU2, cosU2 := math.Sin(u2), math.Cos(u2)

	lambda := L
	lambdaP := 2.0 * math.Pi
	iter := 100
	var sinSigma, cosSigma, sigma, sinAlpha, cosSqAlpha, cos2SigmaM float64

	for math.Abs(lambda-lambdaP) > 1e-12 && iter > 0 {
		iter--
		sinLambda, cosLambda := math.Sin(lambda), math.Cos(lambda)
		t1 := cosU2 * sinLambda
		t2 := cosU1*sinU2 - sinU1*cosU2*cosLambda
		sinSigma = math.Sqrt(t1*t1 + t2*t2)
		if sinSigma == 0 {
			break
		}
		cosSigma = sinU1*sinU2 + cosU1*cosU2*cosLambda
		sigma = math.Atan2(sinSigma, cosSigma)
		sinAlpha = (cosU1 * cosU2 * sinLambda) / sinSigma
		cosSqAlpha = 1.0 - sinAlpha*sinAlpha
		if cosSqAlpha != 0 {
			cos2SigmaM = cosSigma - (2.0*sinU1*sinU2)/cosSqAlpha
		} else {
			cos2SigmaM = 0
		}
		c := (wgs84F / 16.0) * cosSqAlpha * (4.0 + wgs84F*(4.0-3.0*cosSqAlpha))
		lambdaP = lambda
		lambda = L + (1.0-c)*wgs84F*sinAlpha*(sigma+c*sinSigma*(cos2SigmaM+c*cosSigma*(-1.0+2.0*cos2SigmaM*cos2SigmaM)))
	}

	if iter == 0 || math.IsNaN(sigma) || math.IsInf(sigma, 0) {
		miles := HaversineMiles(lat1, lon1, lat2, lon2)
		y := math.Sin(L) * math.Cos(phi2)
		x := math.Cos(phi1)*math.Sin(phi2) - math.Sin(phi1)*math.Cos(phi2)*math.Cos(L)
		brg := math.Mod(math.Mod(toDeg(math.Atan2(y, x)), 360.0)+360.0, 360.0)
		return GeodesicResult{
			Miles:             miles,
			KM:                miles * kmPerMile,
			NM:                miles * nmPerMile,
			InitialBearingDeg: brg,
			BearingText:       FormatBearing(brg),
			Model:             "Sphere fallback",
		}
	}

	uSq := cosSqAlpha * (wgs84A*wgs84A - wgs84B*wgs84B) / (wgs84B * wgs84B)
	a := 1.0 + (uSq/16384.0)*(4096.0+uSq*(-768.0+uSq*(320.0-175.0*uSq)))
	b := (uSq / 1024.0) * (256.0 + uSq*(-128.0+uSq*(74.0-47.0*uSq)))
	deltaSigma := b * sinSigma * (cos2SigmaM + (b/4.0)*(cosSigma*(-1.0+2.0*cos2SigmaM*cos2SigmaM)-(b/6.0)*cos2SigmaM*(-3.0+4.0*sinSigma*sinSigma)*(-3.0+4.0*cos2SigmaM*cos2SigmaM)))

	meters := wgs84B * a * (sigma - deltaSigma)
	fwdAz := math.Atan2(cosU2*math.Sin(lambda), cosU1*sinU2-sinU1*cosU2*math.Cos(lambda))
	brg := math.Mod(math.Mod(toDeg(fwdAz), 360.0)+360.0, 360.0)

	return GeodesicResult{
		Miles:             meters / metersPerMile,
		KM:                meters / 1000.0,
		NM:                meters / metersPerNM,
		InitialBearingDeg: brg,
		BearingText:       FormatBearing(brg),
		Model:             "WGS-84 Vincenty",
	}
}

// EstimateBlockMinutes estimates commercial jet gate-to-gate block time from distance in statute miles.
func EstimateBlockMinutes(miles float64) int {
	if miles <= 0 {
		return 0
	}
	if miles < 350 {
		return int(math.Round(32.0 + (miles/410.0)*60.0))
	}
	if miles < 1200 {
		return int(math.Round(30.0 + (miles/495.0)*60.0))
	}
	if miles < 3500 {
		return int(math.Round(28.0 + (miles/535.0)*60.0))
	}
	return int(math.Round(30.0 + (miles/550.0)*60.0))
}

// ClassifyEU261Band classifies statutory EC 261/2004 and UK261 distance tiers.
// For connecting itineraries on one booking (ECJ Case C-559/16), pass the
// direct origin-to-final-destination great-circle km rather than the sum of legs.
func ClassifyEU261Band(directKM float64, intraEU bool) EU261Band {
	km := int(math.Round(directKM))
	if km <= 1500 {
		return EU261Band{KM: km, Band: "Short-haul <= 1,500 km", EU261EUR: 250, UK261GBP: 220}
	}
	if intraEU {
		uk := 520
		if km <= 3500 {
			uk = 350
		}
		return EU261Band{KM: km, Band: "Intra-EU > 1,500 km (capped)", EU261EUR: 400, UK261GBP: uk}
	}
	if km <= 3500 {
		return EU261Band{KM: km, Band: "Medium-haul 1,500-3,500 km", EU261EUR: 400, UK261GBP: 350}
	}
	return EU261Band{
		KM:                km,
		Band:              "Long-haul > 3,500 km",
		EU261EUR:          600,
		UK261GBP:          520,
		Rerouted3to4hNote: "Reduced 50% (EUR 300 / GBP 260) for 3-4h arrival delay",
	}
}

// ComputeRoute evaluates each leg of a multi-leg itinerary plus direct origin-to-destination km.
func ComputeRoute(stops []Stop) (RouteResult, error) {
	if len(stops) < 2 {
		return RouteResult{}, errors.New("provide at least two stops with Lat and Lon")
	}

	legs := make([]LegResult, 0, len(stops)-1)
	var totalMiles, totalKM, totalNM float64
	var totalMinutes int

	for i := 0; i < len(stops)-1; i++ {
		a, b := stops[i], stops[i+1]
		fromCode := a.Code
		if fromCode == "" {
			fromCode = fmt.Sprintf("S%d", i+1)
		}
		toCode := b.Code
		if toCode == "" {
			toCode = fmt.Sprintf("S%d", i+2)
		}
		g := VincentyGeodesic(a.Lat, a.Lon, b.Lat, b.Lon)
		mins := EstimateBlockMinutes(g.Miles)
		legs = append(legs, LegResult{
			From:         fromCode,
			To:           toCode,
			Miles:        int(math.Round(g.Miles)),
			KM:           int(math.Round(g.KM)),
			NM:           int(math.Round(g.NM)),
			BearingText:  g.BearingText,
			BlockMinutes: mins,
		})
		totalMiles += g.Miles
		totalKM += g.KM
		totalNM += g.NM
		totalMinutes += mins
	}

	direct := VincentyGeodesic(stops[0].Lat, stops[0].Lon, stops[len(stops)-1].Lat, stops[len(stops)-1].Lon)
	detour := int(math.Round(totalMiles - direct.Miles))
	if detour < 0 {
		detour = 0
	}

	return RouteResult{
		Legs:                 legs,
		TotalMiles:           int(math.Round(totalMiles)),
		TotalKM:              int(math.Round(totalKM)),
		TotalNM:              int(math.Round(totalNM)),
		TotalBlockMinutes:    totalMinutes,
		DirectOriginToDestKM: int(math.Round(direct.KM)),
		DetourMiles:          detour,
	}, nil
}
