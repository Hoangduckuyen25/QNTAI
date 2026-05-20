export type HalongLocationKey = "halong" | "bachay" | "yentu" | "coto";

export type HalongLocation = {
  key: HalongLocationKey;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  routeHint: string;
};

export const HALONG_LOCATIONS: HalongLocation[] = [
  {
    key: "halong",
    name: "Vịnh Hạ Long",
    description: "Trung tâm du lịch biển, tàu tham quan, ngắm cảnh.",
    latitude: 20.9101,
    longitude: 107.1839,
    routeHint: "Khu trung tâm Hạ Long",
  },
  {
    key: "bachay",
    name: "Bãi Cháy",
    description: "Khu vui chơi, ăn uống, đi bộ biển và chợ đêm.",
    latitude: 20.9557,
    longitude: 107.0745,
    routeHint: "Khu du lịch Bãi Cháy",
  },
  {
    key: "yentu",
    name: "Yên Tử",
    description: "Tâm linh, cáp treo, núi và trải nghiệm văn hóa.",
    latitude: 21.1281,
    longitude: 106.9024,
    routeHint: "Khu di tích Yên Tử",
  },
  {
    key: "coto",
    name: "Đảo Cô Tô",
    description: "Biển đẹp, cát trắng, lịch trình nghỉ dưỡng.",
    latitude: 20.9757,
    longitude: 107.7560,
    routeHint: "Đảo Cô Tô",
  },
];

export function getHalongLocation(key?: string | null) {
  return HALONG_LOCATIONS.find((item) => item.key === key) ?? HALONG_LOCATIONS[0];
}