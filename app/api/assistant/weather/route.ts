import { NextResponse } from "next/server";
import { getHalongLocation } from "@/lib/halong-locations";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const placeKey = url.searchParams.get("place");
  const location = getHalongLocation(placeKey);

  const api = new URL("https://api.open-meteo.com/v1/forecast");
  api.searchParams.set("latitude", String(location.latitude));
  api.searchParams.set("longitude", String(location.longitude));
  api.searchParams.set("timezone", "auto");
  api.searchParams.set(
    "current",
    [
      "temperature_2m",
      "apparent_temperature",
      "relative_humidity_2m",
      "weather_code",
      "wind_speed_10m",
    ].join(",")
  );
  api.searchParams.set(
    "hourly",
    [
      "temperature_2m",
      "weather_code",
      "precipitation_probability",
      "relative_humidity_2m",
      "wind_speed_10m",
    ].join(",")
  );
  api.searchParams.set("forecast_days", "2");

  const response = await fetch(api.toString(), {
    cache: "no-store",
  });

  if (!response.ok) {
    return NextResponse.json(
      { error: "weather_fetch_failed" },
      { status: 500 }
    );
  }

  const payload = await response.json();

  return NextResponse.json({
    place: location,
    current: payload.current ?? null,
    hourly: payload.hourly ?? null,
    hourly_units: payload.hourly_units ?? null,
  });
}