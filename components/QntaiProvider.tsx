"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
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

function sortContent(items: ContentItem[]) {
  return sortContentItems(items);
}

export function QntaiProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<SiteData>(defaultSiteData);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as SiteData;
        setData({
          places: Array.isArray(parsed.places) ? parsed.places : defaultSiteData.places,
          foods: Array.isArray(parsed.foods) ? parsed.foods : defaultSiteData.foods,
          services: Array.isArray(parsed.services) ? parsed.services : defaultSiteData.services,
          bookings: Array.isArray(parsed.bookings) ? parsed.bookings : defaultSiteData.bookings,
        });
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
        const parsed = JSON.parse(event.newValue) as SiteData;
        setData({
          places: Array.isArray(parsed.places) ? parsed.places : defaultSiteData.places,
          foods: Array.isArray(parsed.foods) ? parsed.foods : defaultSiteData.foods,
          services: Array.isArray(parsed.services) ? parsed.services : defaultSiteData.services,
          bookings: Array.isArray(parsed.bookings) ? parsed.bookings : defaultSiteData.bookings,
        });
      } catch {
        // bỏ qua
      }
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const saveContent = (kind: ContentKind, item: ContentInput) => {
    setData((prev) => {
      const nextItem: ContentItem = {
        ...item,
        id: item.id ?? crypto.randomUUID(),
        slug: slugify(item.name),
      };

      const collection = prev[kind];
      const exists = collection.some((x) => x.id === nextItem.id);

      const nextCollection = exists
        ? collection.map((x) => (x.id === nextItem.id ? nextItem : x))
        : [nextItem, ...collection];

      return {
        ...prev,
        [kind]: sortContent(nextCollection as ContentItem[]),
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
        id: crypto.randomUUID(),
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