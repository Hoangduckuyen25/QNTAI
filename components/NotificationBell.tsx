"use client";

import { useMemo, useState } from "react";
import { Bell, CheckCheck, X } from "lucide-react";
import { useQntaiStore } from "@/components/QntaiProvider";

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const { notifications, markNotificationRead, clearNotifications } = useQntaiStore();

  const unread = useMemo(
    () => notifications.filter((item) => !item.read).length,
    [notifications]
  );

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200"
      >
        <Bell className="h-4 w-4 text-sky-500" />
        Thông báo
        {unread > 0 ? (
          <span className="ml-1 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-rose-500 px-2 text-xs font-bold text-white">
            {unread}
          </span>
        ) : null}
      </button>

      {open ? (
        <div className="absolute right-0 top-14 z-50 w-[360px] overflow-hidden rounded-[28px] bg-white shadow-2xl ring-1 ring-slate-100">
          <div className="flex items-center justify-between border-b border-slate-100 p-4">
            <div>
              <p className="text-sm text-slate-500">Realtime</p>
              <h4 className="text-lg font-black">Thông báo hệ thống</h4>
            </div>
            <button
              onClick={() => {
                clearNotifications();
              }}
              className="rounded-2xl bg-slate-100 p-2 text-slate-500"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-[420px] space-y-2 overflow-auto p-3">
            {notifications.length === 0 ? (
              <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                Chưa có thông báo nào.
              </div>
            ) : (
              notifications.map((item) => (
                <button
                  key={item.id}
                  onClick={() => markNotificationRead(item.id)}
                  className={`w-full rounded-[22px] border p-4 text-left transition ${
                    item.read
                      ? "border-slate-100 bg-white"
                      : "border-sky-100 bg-sky-50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">{item.title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {item.message}
                      </p>
                      <p className="mt-2 text-xs text-slate-400">
                        {new Date(item.createdAt).toLocaleString("vi-VN")}
                      </p>
                    </div>
                    {!item.read ? <CheckCheck className="h-4 w-4 text-sky-500" /> : null}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}