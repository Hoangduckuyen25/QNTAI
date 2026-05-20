"use client";

import { useEffect, useMemo, useState } from "react";
import L from "leaflet";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import { ArrowUpRight, MapPin, Navigation2, Crosshair } from "lucide-react";
import {
  HALONG_LOCATIONS,
  getHalongLocation,
  type HalongLocationKey,
} from "@/lib/halong-locations";

const ICON_2X =
  "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png";
const ICON_1X =
  "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
const SHADOW =
  "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";

if (typeof window !== "undefined") {
  delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: () => string })._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: ICON_2X,
    iconUrl: ICON_1X,
    shadowUrl: SHADOW,
  });
}

function FlyToLocation({ keyName }: { keyName: HalongLocationKey }) {
  const map = useMap();
  const location = getHalongLocation(keyName);

  useEffect(() => {
    map.flyTo([location.latitude, location.longitude], 12, {
      duration: 1.1,
    });
  }, [keyName, location.latitude, location.longitude, map]);

  return null;
}

export default function HalongMap() {
  const [active, setActive] = useState<HalongLocationKey>("halong");
  const [userPos, setUserPos] = useState<[number, number] | null>(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState("");

  const selected = useMemo(() => getHalongLocation(active), [active]);

  const openDirections = (lat: number, lng: number) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const locateMe = () => {
    if (!navigator.geolocation) {
      setGeoError("Trình duyệt không hỗ trợ định vị.");
      return;
    }

    setGeoError("");
    setGeoLoading(true);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserPos([pos.coords.latitude, pos.coords.longitude]);
        setGeoLoading(false);
      },
      () => {
        setGeoError("Không lấy được vị trí của bạn.");
        setGeoLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  };

  return (
    <section className="glass rounded-[34px] p-6 shadow-xl">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-sky-600">
            Bản đồ tương tác realtime
          </p>
          <h3 className="mt-2 text-3xl font-black">
            Chọn khu vực và mở chỉ đường
          </h3>
          <p className="mt-3 max-w-2xl text-slate-600">
            Bản đồ dùng Leaflet + OpenStreetMap, có marker cho từng khu vực, có thể định vị vị trí của bạn và mở đường đi ngay.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={locateMe}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-700 shadow-sm"
          >
            <Crosshair className="h-4 w-4" />
            {geoLoading ? "Đang định vị..." : "Định vị tôi"}
          </button>

          <button
            onClick={() => openDirections(selected.latitude, selected.longitude)}
            className="inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-4 py-3 font-semibold text-white shadow-lg shadow-sky-200"
          >
            <Navigation2 className="h-4 w-4" />
            Mở chỉ đường
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {HALONG_LOCATIONS.map((item) => (
          <button
            key={item.key}
            onClick={() => setActive(item.key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              active === item.key
                ? "bg-emerald-500 text-white"
                : "bg-white text-slate-700 shadow-sm ring-1 ring-slate-100 hover:bg-slate-50"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      {geoError ? (
        <div className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {geoError}
        </div>
      ) : null}

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[28px] bg-white p-5 shadow-sm ring-1 ring-slate-100">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-sky-50 p-3 text-sky-600">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Khu vực đang chọn</p>
              <h4 className="text-2xl font-black text-slate-900">
                {selected.name}
              </h4>
            </div>
          </div>

          <p className="mt-4 leading-7 text-slate-600">{selected.description}</p>

          <div className="mt-5 rounded-[24px] bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Gợi ý hành trình</p>
            <p className="mt-2 font-semibold text-slate-900">
              {selected.routeHint}
            </p>
          </div>

          <div className="mt-5 grid gap-3">
            {HALONG_LOCATIONS.map((item) => (
              <button
                key={item.key}
                onClick={() => setActive(item.key)}
                className={`rounded-[22px] border px-4 py-3 text-left transition ${
                  active === item.key
                    ? "border-sky-200 bg-sky-50"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">{item.name}</p>
                    <p className="text-sm text-slate-500">{item.description}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-slate-100">
          <MapContainer
            center={[selected.latitude, selected.longitude]}
            zoom={11}
            scrollWheelZoom
            className="h-[560px] w-full"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <FlyToLocation keyName={active} />

            {userPos ? (
              <Marker position={userPos}>
                <Popup>
                  <div className="space-y-2">
                    <p className="font-semibold">Vị trí của bạn</p>
                    <p className="text-sm text-slate-600">
                      Điểm đang định vị theo GPS của trình duyệt.
                    </p>
                  </div>
                </Popup>
              </Marker>
            ) : null}

            {HALONG_LOCATIONS.map((item) => (
              <Marker key={item.key} position={[item.latitude, item.longitude]}>
                <Popup>
                  <div className="space-y-2">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-slate-600">{item.description}</p>
                    <button
                      onClick={() => openDirections(item.latitude, item.longitude)}
                      className="inline-flex text-sm font-semibold text-sky-600"
                    >
                      Mở chỉ đường
                    </button>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </section>
  );
}