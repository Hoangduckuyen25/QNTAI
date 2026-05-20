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

type NotificationItem = {
  id: string;
  title: string;
  message: string;
  kind: "booking" | "system" | "warning";
  read: boolean;
  createdAt: string;
  href?: string;
};

type StoreValue = {
  data: SiteData;
  notifications: NotificationItem[];
  ready: boolean;
  saveContent: (kind: ContentKind, item: ContentInput) => void;
  deleteContent: (kind: ContentKind, id: string) => void;
  addBooking: (booking: BookingInput) => void;
  updateBooking: (id: string, patch: Partial<Booking>) => void;
  resetData: () => void;
  pushNotification: (input: Omit<NotificationItem, "id" | "read" | "createdAt">) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
};

const QntaiContext = createContext<StoreValue | null>(null);

const DATA_KEY = STORAGE_KEY;
const NOTIFICATION_KEY = `${STORAGE_KEY}:notifications`;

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
    // fallback below
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
};

function normalizeData(input: Partial<SiteData> | null | undefined): SiteData {
  return {
    places: Array.isArray(input?.places) ? input.places : defaultSiteData.places,
    foods: Array.isArray(input?.foods) ? input.foods : defaultSiteData.foods,
    services: Array.isArray(input?.services) ? input.services : defaultSiteData.services,
    bookings: Array.isArray(input?.bookings) ? input.bookings : defaultSiteData.bookings,
  };
}

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function QntaiProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<SiteData>(defaultSiteData);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedData = loadJSON<Partial<SiteData> | null>(DATA_KEY, null);
      const savedNotifications = loadJSON<NotificationItem[]>(NOTIFICATION_KEY, []);
      if (savedData) setData(normalizeData(savedData));
      setNotifications(Array.isArray(savedNotifications) ? savedNotifications : []);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(DATA_KEY, JSON.stringify(data));
  }, [data, ready]);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(NOTIFICATION_KEY, JSON.stringify(notifications));
  }, [notifications, ready]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === DATA_KEY && event.newValue) {
        try {
          const parsed = JSON.parse(event.newValue) as Partial<SiteData>;
          setData(normalizeData(parsed));
        } catch {
          // ignore
        }
      }

      if (event.key === NOTIFICATION_KEY && event.newValue) {
        try {
          const parsed = JSON.parse(event.newValue) as NotificationItem[];
          setNotifications(Array.isArray(parsed) ? parsed : []);
        } catch {
          // ignore
        }
      }
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const pushNotification = (input: Omit<NotificationItem, "id" | "read" | "createdAt">) => {
    const note: NotificationItem = {
      ...input,
      id: createId(),
      read: false,
      createdAt: new Date().toISOString(),
    };

    setNotifications((prev) => [note, ...prev].slice(0, 50));
  };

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

    pushNotification({
      kind: "system",
      title: `Đã lưu ${kind}`,
      message: `${item.name} vừa được cập nhật trong hệ thống.`,
    });
  };

  const deleteContent = (kind: ContentKind, id: string) => {
    setData((prev) => ({
      ...prev,
      [kind]: prev[kind].filter((item) => item.id !== id),
    }));

    pushNotification({
      kind: "warning",
      title: `Đã xoá ${kind}`,
      message: "Một mục nội dung đã được xoá khỏi website.",
    });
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

    pushNotification({
      kind: "booking",
      title: "Có đơn mới",
      message: `${booking.itemName} vừa được khách đặt.`,
      href: "/admin",
    });
  };

  const updateBooking = (id: string, patch: Partial<Booking>) => {
    let changedToStatus: Booking["status"] | null = null;
    let bookingName = "";

    setData((prev) => {
      const current = prev.bookings.find((b) => b.id === id);
      if (current) {
        bookingName = current.itemName;
        if (patch.status && patch.status !== current.status) {
          changedToStatus = patch.status;
        }
      }

      return {
        ...prev,
        bookings: prev.bookings.map((booking) =>
          booking.id === id ? { ...booking, ...patch } : booking
        ),
      };
    });

    if (changedToStatus) {
      pushNotification({
        kind: changedToStatus === "Đã xác nhận" ? "system" : "booking",
        title: "Cập nhật booking",
        message: `${bookingName} đã chuyển sang trạng thái ${changedToStatus}.`,
        href: "/admin",
      });
    }
  };

  const resetData = () => {
    setData(defaultSiteData);
    pushNotification({
      kind: "system",
      title: "Khôi phục dữ liệu mẫu",
      message: "Hệ thống đã được đưa về dữ liệu mặc định.",
    });
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((note) => (note.id === id ? { ...note, read: true } : note))
    );
  };

  const clearNotifications = () => setNotifications([]);

  const value = useMemo<StoreValue>(
    () => ({
      data,
      notifications,
      ready,
      saveContent,
      deleteContent,
      addBooking,
      updateBooking,
      resetData,
      pushNotification,
      markNotificationRead,
      clearNotifications,
    }),
    [data, notifications, ready]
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