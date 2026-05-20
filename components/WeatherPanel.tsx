"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CloudRain,
  CloudSun,
  Droplets,
  MapPin,
  RotateCcw,
  Thermometer,
  Wind,
  Clock3,
} from "lucide-react";
import { HALONG_LOCATIONS, type HalongLocationKey } from "@/lib/halong-locations";

type WeatherPayload = {
  place: {
    key: HalongLocationKey;
    name: string;
    description: string;
    latitude: number;
    longitude: number;
    routeHint: string;
  };
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    weather_code: number;
    wind_speed_10m: number;
    time: string;
  } | null;
  hourly: {
    time: string[];
    temperature_2m: number[];
    weather_code?: number[];
    precipitation_probability?: number[];
    relative_humidity_2m?: number[];
    wind_speed_10m?: number[];
  } | null;
};

function weatherText(code: number) {
  if (code === 0) return "Trời quang";
  if (code === 1 || code === 2) return "Ít mây";
  if (code === 3) return "Nhiều mây";
  if (code === 45 || code === 48) return "Sương mù";
  if (code >= 51 && code <= 67) return "Mưa phùn / mưa";
  if (code >= 71 && code <= 77) return "Tuyết";
  if (code >= 80 && code <= 82) return "Mưa rào";
  if (code >= 95) return "Dông";
  return "Thời tiết thay đổi";
}

export default function WeatherPanel() {
  const [place, setPlace] = useState<HalongLocationKey>("halong");
  const [data, setData] = useState<WeatherPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [now, setNow] = useState("");
  const [updatedAt, setUpdatedAt] = useState("");

  const selected = useMemo(
    () => HALONG_LOCATIONS.find((item) => item.key === place) ?? HALONG_LOCATIONS[0],
    [place]
  );

  useEffect(() => {
    const tick = () => {
      setNow(
        new Date().toLocaleString("vi-VN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        })
      );
    };

    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const load = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/weather?place=${place}`, {
        cache: "no-store",
      });
      const json = (await response.json()) as WeatherPayload;
      setData(json);
      setUpdatedAt(new Date().toLocaleTimeString("vi-VN"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [place]);

  const current = data?.current ?? null;
  const forecast = data?.hourly ?? null;

  return (
    <aside className="glass rounded-[34px] p-6 shadow-xl">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-sky-600">
            Thời tiết realtime
          </p>
          <h3 className="mt-2 text-3xl font-black">{selected.name}</h3>
          <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600">
            Dữ liệu cập nhật tự động, hiển thị nhiệt độ, độ ẩm, gió và thời gian thực.
          </p>
        </div>

        <button
          onClick={() => void load()}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm"
        >
          <RotateCcw className="h-4 w-4" />
          Tải lại
        </button>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {HALONG_LOCATIONS.map((item) => (
          <button
            key={item.key}
            onClick={() => setPlace(item.key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              place === item.key
                ? "bg-sky-500 text-white"
                : "bg-white text-slate-700 shadow-sm ring-1 ring-slate-100 hover:bg-slate-50"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="mt-8 rounded-[28px] bg-white p-6 text-slate-500 shadow-sm">
          Đang tải dữ liệu thời tiết...
        </div>
      ) : current ? (
        <>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-[28px] bg-gradient-to-r from-sky-500 to-emerald-500 p-6 text-white shadow-lg">
              <div className="flex items-center gap-3">
                <Thermometer className="h-6 w-6" />
                <p className="font-semibold">Nhiệt độ hiện tại</p>
              </div>
              <h2 className="mt-4 text-5xl font-black">
                {Math.round(current.temperature_2m)}°
              </h2>
              <p className="mt-2 text-sm text-white/90">
                Cảm nhận: {Math.round(current.apparent_temperature)}°
              </p>
            </div>

            <div className="rounded-[28px] bg-white p-5 shadow-sm ring-1 ring-slate-100">
              <div className="flex items-center gap-3 text-slate-700">
                <CloudSun className="h-6 w-6 text-sky-500" />
                <p className="font-semibold">{weatherText(current.weather_code)}</p>
              </div>

              <div className="mt-4 space-y-3 text-sm text-slate-600">
                <p className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-cyan-500" />
                  Độ ẩm: {current.relative_humidity_2m}%
                </p>
                <p className="flex items-center gap-2">
                  <Wind className="h-4 w-4 text-emerald-500" />
                  Gió: {current.wind_speed_10m} km/h
                </p>
                <p className="flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-yellow-500" />
                  Realtime: {now}
                </p>
                <p className="text-slate-500">Cập nhật: {updatedAt}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-[28px] bg-white p-5 shadow-sm ring-1 ring-slate-100">
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-xl font-bold">Dự báo 6 giờ tới</h4>
              <span className="text-sm text-slate-500">
                {selected.routeHint}
              </span>
            </div>

            <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
              {(forecast?.time ?? []).slice(0, 6).map((time, index) => (
                <div key={time} className="rounded-[22px] bg-slate-50 p-4 text-center">
                  <p className="text-xs text-slate-500">
                    {new Date(time).toLocaleTimeString("vi-VN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                  <p className="mt-2 text-2xl font-black text-slate-900">
                    {Math.round(forecast?.temperature_2m?.[index] ?? 0)}°
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    {weatherText(forecast?.weather_code?.[index] ?? 0)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
            <CloudRain className="h-4 w-4" />
            Dữ liệu đang cập nhật tự động mỗi vài phút
          </div>
        </>
      ) : (
        <div className="mt-8 rounded-[28px] bg-white p-6 text-slate-500 shadow-sm">
          Không lấy được dữ liệu thời tiết.
        </div>
      )}
    </aside>
  );
}