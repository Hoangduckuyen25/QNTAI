"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  Booking,
  BookingInput,
  ContentInput,
  ContentKind,
  ContentItem,
  defaultSiteData,
  slugify,
  SiteData,
  sortContentItems,
  STORAGE_KEY,
} from "@/lib/qntai-data";

type StoreValue = {
  data: SiteData;
  ready: boolean;
  saveContent: (kind: ContentKind, item: ContentInput) => void;
  deleteContent: (kind: ContentKind, id: string) => void;
  addBooking: (booking: BookingInput) => void;
  updateBooking: (id: string, patch: Partial<Booking>) => void;
  resetData: () => void;
};

const QntaiContext = createContext<StoreValue | null>(null);

const createId = () => {
  try {
    if (
      typeof globalThis !== "undefined" &&
      "crypto" in globalThis &&
      typeof globalThis.crypto?.randomUUID === "function"
    ) {
      return globalThis.crypto.randomUUID();
    }
  } catch {
    // fallback bên dưới
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
};

function normalizeData(input: Partial<SiteData> | null | undefined): SiteData {
  return {
    places: Array.isArray(input?.places) ? input.places : defaultSiteData.places,
    foods: Array.isArray(input?.foods) ? input.foods : defaultSiteData.foods,
    services: Array.isArray(input?.services)
      ? input.services
      : defaultSiteData.services,
    bookings: Array.isArray(input?.bookings)
      ? input.bookings
      : defaultSiteData.bookings,
  };
}

export function QntaiProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<SiteData>(defaultSiteData);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<SiteData>;
        setData(normalizeData(parsed));
      }
    } catch {
      setData(defaultSiteData);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data, ready]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY || !event.newValue) return;

      try {
        const parsed = JSON.parse(event.newValue) as Partial<SiteData>;
        setData(normalizeData(parsed));
      } catch {
        // bỏ qua dữ liệu lỗi
      }
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const saveContent = (kind: ContentKind, item: ContentInput) => {
    setData((prev) => {
      const nextItem: ContentItem = {
        ...item,
        id: item.id ?? createId(),
        slug: slugify(item.name),
      };

      const list = prev[kind];
      const exists = list.some((x) => x.id === nextItem.id);

      const nextList = exists
        ? list.map((x) => (x.id === nextItem.id ? nextItem : x))
        : [nextItem, ...list];

      return {
        ...prev,
        [kind]: sortContentItems(nextList as ContentItem[]),
      };
    });
  };

  const deleteContent = (kind: ContentKind, id: string) => {
    setData((prev) => ({
      ...prev,
      [kind]: prev[kind].filter((item) => item.id !== id),
    }));
  };

  const addBooking = (booking: BookingInput) => {
    setData((prev) => {
      const nextBooking: Booking = {
        id: createId(),
        itemType: booking.itemType,
        itemName: booking.itemName,
        people: booking.people ?? 2,
        note: booking.note ?? "",
        status: booking.status ?? "Chờ xác nhận",
        createdAt: new Date().toISOString(),
      };

      return {
        ...prev,
        bookings: [nextBooking, ...prev.bookings].sort((a, b) =>
          b.createdAt.localeCompare(a.createdAt)
        ),
      };
    });
  };

  const updateBooking = (id: string, patch: Partial<Booking>) => {
    setData((prev) => ({
      ...prev,
      bookings: prev.bookings.map((booking) =>
        booking.id === id ? { ...booking, ...patch } : booking
      ),
    }));
  };

  const resetData = () => setData(defaultSiteData);

  const value = useMemo<StoreValue>(
    () => ({
      data,
      ready,
      saveContent,
      deleteContent,
      addBooking,
      updateBooking,
      resetData,
    }),
    [data, ready]
  );

  return <QntaiContext.Provider value={value}>{children}</QntaiContext.Provider>;
}

export function useQntaiStore() {
  const ctx = useContext(QntaiContext);
  if (!ctx) {
    throw new Error("useQntaiStore must be used inside QntaiProvider");
  }
  return ctx;
}