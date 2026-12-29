package flightmilesgeodesic

import (
	"math"
	"testing"
)

func TestVincentyLAXNRT(t *testing.T) {
	g := VincentyGeodesic(33.942501, -118.407997, 35.764702, 140.386002)
	if math.Round(g.Miles) != 5451 {
		t.Fatalf("expected 5451 mi for LAX-NRT, got %.2f", g.Miles)
	}
	if math.Round(g.NM) != 4737 {
		t.Fatalf("expected 4737 nm for LAX-NRT, got %.2f", g.NM)
	}
	if g.Model != "WGS-84 Vincenty" {
		t.Fatalf("expected WGS-84 Vincenty model, got %s", g.Model)
	}
}

func TestConnectingRouteAndEU261Bands(t *testing.T) {
	res, err := ComputeRoute([]Stop{
		{Code: "EDI", Lat: 55.950145, Lon: -3.372288},
		{Code: "LHR", Lat: 51.4706, Lon: -0.461941},
		{Code: "JFK", Lat: 40.639447, Lon: -73.779317},
	})
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if res.DirectOriginToDestKM != 5239 {
		t.Fatalf("expected 5239 km direct for EDI-LHR-JFK, got %d", res.DirectOriginToDestKM)
	}
	if res.TotalKM <= res.DirectOriginToDestKM {
		t.Fatalf("expected flown km (%d) > direct km (%d)", res.TotalKM, res.DirectOriginToDestKM)
	}

	bLong := ClassifyEU261Band(float64(res.DirectOriginToDestKM), false)
	if bLong.EU261EUR != 600 || bLong.UK261GBP != 520 {
		t.Fatalf("unexpected long-haul tier: %+v", bLong)
	}

	bShort := ClassifyEU261Band(1445.72, false)
	if bShort.EU261EUR != 250 || bShort.UK261GBP != 220 {
		t.Fatalf("unexpected short-haul tier: %+v", bShort)
	}

	bMed := ClassifyEU261Band(1564.13, false)
	if bMed.EU261EUR != 400 || bMed.UK261GBP != 350 {
		t.Fatalf("unexpected medium-haul tier: %+v", bMed)
	}

	bIntra := ClassifyEU261Band(2430.21, true)
	if bIntra.EU261EUR != 400 || bIntra.UK261GBP != 350 {
		t.Fatalf("unexpected intra-EU capped tier: %+v", bIntra)
	}
}
