"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Database,
  Edit3,
  MapPin,
  RefreshCcw,
  Save,
  Sparkles,
  Star,
  Trash2,
  Ticket,
  Users,
  CalendarDays,
  Soup,
} from "lucide-react";
import {
  ContentInput,
  ContentKind,
  kindLabel,
  kindPalette,
  kindRoute,
} from "@/lib/qntai-data";
import { useQntaiStore } from "@/components/QntaiProvider";

type FormState = {
  id?: string;
  name: string;
  description: string;
  image: string;
  price: string;
  badge: string;
  rating: number;
  highlights: string;
  location: string;
  category: string;
  featured: boolean;
};

const defaultForm = (kind: ContentKind): FormState => {
  const defaults = {
    places: { badge: "Nổi bật", category: "Biển xanh", location: "Hạ Long" },
    foods: { badge: "Phổ biến", category: "Đặc sản", location: "Quảng Ninh" },
    services: { badge: "Đặt ngay", category: "Trải nghiệm", location: "Hạ Long" },
  }[kind];

  return {
    name: "",
    description: "",
    image: "",
    price: "",
    badge: defaults.badge,
    rating: 4.8,
    highlights: "",
    location: defaults.location,
    category: defaults.category,
    featured: true,
  };
};

export default function Page() {
  const { data, ready, saveContent, deleteContent, updateBooking, resetData } =
    useQntaiStore();

  const [activeTab, setActiveTab] = useState<ContentKind>("places");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(defaultForm("places"));
  const [notice, setNotice] = useState("");

  const palette = kindPalette(activeTab);
  const items = data[activeTab];

  useEffect(() => {
    setForm(defaultForm(activeTab));
    setEditingId(null);
  }, [activeTab]);

  const stats = useMemo(() => {
    const avgRating =
      items.length === 0 ? 0 : items.reduce((sum, item) => sum + item.rating, 0) / items.length;

    return [
      { label: "Tổng booking", value: data.bookings.length, icon: <Ticket className="h-5 w-5" /> },
      { label: "Địa điểm", value: data.places.length, icon: <MapPin className="h-5 w-5" /> },
      { label: "Ẩm thực", value: data.foods.length, icon: <Soup className="h-5 w-5" /> },
      { label: "Dịch vụ", value: data.services.length, icon: <CalendarDays className="h-5 w-5" /> },
      { label: "Điểm TB", value: avgRating.toFixed(1), icon: <Star className="h-5 w-5" /> },
    ];
  }, [data, items]);

  const startAddNew = () => {
    setForm(defaultForm(activeTab));
    setEditingId(null);
  };

  const startEdit = (item: (typeof items)[number]) => {
    setEditingId(item.id);
    setForm({
      id: item.id,
      name: item.name,
      description: item.description,
      image: item.image,
      price: item.price,
      badge: item.badge,
      rating: item.rating,
      highlights: item.highlights.join(", "),
      location: item.location,
      category: item.category,
      featured: !!item.featured,
    });
  };

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(""), 2200);
  };

  const onSave = () => {
    if (!form.name.trim() || !form.description.trim() || !form.image.trim()) {
      flash("Vui lòng nhập đủ tên, mô tả và ảnh.");
      return;
    }

    const payload: ContentInput = {
      id: editingId ?? form.id,
      name: form.name.trim(),
      description: form.description.trim(),
      image: form.image.trim(),
      price: form.price.trim() || "Miễn phí",
      badge: form.badge.trim() || "Mới",
      rating: Number(form.rating) || 4.8,
      highlights: form.highlights
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      location: form.location.trim() || "Hạ Long",
      category: form.category.trim() || kindLabel(activeTab),
      featured: form.featured,
    };

    saveContent(activeTab, payload);
    setEditingId(null);
    setForm(defaultForm(activeTab));
    flash("Đã lưu nội dung thành công.");
  };

  const removeItem = (id: string) => {
    deleteContent(activeTab, id);
    if (editingId === id) startAddNew();
    flash("Đã xoá mục.");
  };

  if (!ready) {
    return (
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 text-slate-500">
          Đang tải trang quản trị...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-sky-50 to-emerald-50 text-slate-900">
      <section className="mx-auto max-w-7xl px-6 py-8 md:px-12">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Về trang chủ
          </Link>

          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-sky-700 shadow-sm ring-1 ring-sky-100">
            <Sparkles className="h-4 w-4" />
            Trang quản trị QNTAI
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[28px] border border-white bg-white p-5 shadow-xl shadow-slate-100"
            >
              <div className="flex items-center justify-between text-slate-500">
                <span>{stat.label}</span>
                <span className="rounded-2xl bg-sky-50 p-2 text-sky-600">{stat.icon}</span>
              </div>
              <p className="mt-5 text-4xl font-bold text-slate-900">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-4 md:px-12">
        <div className="rounded-[34px] bg-gradient-to-r from-sky-500 via-emerald-500 to-amber-400 p-[1px] shadow-2xl">
          <div className="rounded-[33px] bg-white p-8 md:p-10">
            <div className="grid gap-6 md:grid-cols-[1.05fr_0.95fr] md:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
                  Dữ liệu nội dung
                </p>
                <h1 className="mt-3 text-4xl font-bold md:text-6xl">
                  Quản lý {kindLabel(activeTab).toLowerCase()} bằng admin
                </h1>
                <p className="mt-5 max-w-2xl leading-8 text-slate-600">
                  Tất cả địa điểm, ẩm thực và dịch vụ đều được thêm từ đây. Trang chủ, trang
                  chi tiết và AI sẽ đọc dữ liệu này trực tiếp.
                </p>
              </div>

              <div className="rounded-[30px] bg-slate-50 p-6 ring-1 ring-slate-100">
                <div className="grid gap-3 sm:grid-cols-3">
                  {(["places", "foods", "services"] as ContentKind[]).map((tab) => {
                    const active = tab === activeTab;
                    return (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                          active
                            ? `${kindPalette(tab).main} text-white`
                            : "bg-white text-slate-700 shadow-sm ring-1 ring-slate-100 hover:bg-slate-50"
                        }`}
                      >
                        {kindLabel(tab)}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 flex gap-3">
                  <button
                    onClick={startAddNew}
                    className="flex-1 rounded-2xl bg-sky-500 px-4 py-3 font-semibold text-white shadow-lg shadow-sky-200"
                  >
                    Thêm mới
                  </button>
                  <button
                    onClick={resetData}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-700"
                  >
                    Khôi phục mẫu
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:px-12 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[34px] bg-white p-6 shadow-xl shadow-slate-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
                Danh sách {kindLabel(activeTab).toLowerCase()}
              </p>
              <h2 className="mt-2 text-3xl font-bold">Các mục đang có</h2>
            </div>
            <div className={`rounded-full px-4 py-2 text-sm font-medium ${palette.soft} ${palette.text}`}>
              {items.length} mục
            </div>
          </div>

          <div className="mt-6 grid gap-5">
            {items.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-[28px] border border-slate-100 bg-slate-50"
              >
                <div className="grid gap-0 md:grid-cols-[180px_1fr]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-48 w-full object-cover md:h-full"
                  />
                  <div className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900">{item.name}</h3>
                        <p className="mt-1 text-sm text-slate-500">
                          {item.location} • {item.category}
                        </p>
                      </div>
                      <div className="rounded-full bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                        {item.price}
                      </div>
                    </div>

                    <p className="mt-4 leading-7 text-slate-600">{item.description}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.highlights.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full px-3 py-1 text-xs font-medium ${palette.soft} ${palette.text}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        onClick={() => startEdit(item)}
                        className="inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-4 py-3 font-semibold text-white"
                      >
                        <Edit3 className="h-4 w-4" />
                        Sửa
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 font-semibold text-rose-600 shadow-sm ring-1 ring-rose-100"
                      >
                        <Trash2 className="h-4 w-4" />
                        Xoá
                      </button>
                      <Link
                        href={`${kindRoute(activeTab)}?slug=${item.slug}`}
                        className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3 font-semibold text-white"
                      >
                        Xem trên web
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {items.length === 0 ? (
              <div className="rounded-[28px] border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-slate-500">
                Chưa có dữ liệu. Hãy thêm mục mới ở bên phải.
              </div>
            ) : null}
          </div>
        </div>

        <div className="space-y-8">
          <div className="rounded-[34px] bg-white p-6 shadow-xl shadow-slate-100">
            <div className="flex items-center gap-3">
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${palette.main} text-white`}>
                <Save className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-slate-500">
                  {editingId ? "Đang chỉnh sửa" : "Thêm mới"}
                </p>
                <h3 className="text-2xl font-bold">
                  Form {kindLabel(activeTab).toLowerCase()}
                </h3>
              </div>
            </div>

            <div className="mt-5 grid gap-4">
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Tên mục"
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                />
                <input
                  value={form.price}
                  onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))}
                  placeholder="Giá"
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                />
              </div>

              <input
                value={form.badge}
                onChange={(e) => setForm((prev) => ({ ...prev, badge: e.target.value }))}
                placeholder="Badge"
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              />

              <div className="grid gap-4 md:grid-cols-2">
                <input
                  value={form.location}
                  onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
                  placeholder="Địa điểm / khu vực"
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                />
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="5"
                  value={form.rating}
                  onChange={(e) => setForm((prev) => ({ ...prev, rating: Number(e.target.value) }))}
                  placeholder="Đánh giá"
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                />
              </div>

              <input
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                placeholder="Danh mục"
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              />

              <textarea
                value={form.description}
                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Mô tả"
                rows={4}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              />

              <textarea
                value={form.highlights}
                onChange={(e) => setForm((prev) => ({ ...prev, highlights: e.target.value }))}
                placeholder="Điểm nổi bật, ngăn cách bằng dấu phẩy"
                rows={3}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              />

              <input
                value={form.image}
                onChange={(e) => setForm((prev) => ({ ...prev, image: e.target.value }))}
                placeholder="Link ảnh"
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              />

              <label className="inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <input
                  checked={form.featured}
                  onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
                  type="checkbox"
                  className="h-4 w-4"
                />
                Đánh dấu nổi bật
              </label>

              <div className="flex gap-3">
                <button
                  onClick={onSave}
                  className={`flex-1 rounded-2xl px-4 py-3 font-semibold text-white ${palette.main} ${palette.mainHover}`}
                >
                  <Save className="mr-2 inline h-4 w-4" />
                  Lưu
                </button>
                <button
                  onClick={startAddNew}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-700"
                >
                  <RefreshCcw className="mr-2 inline h-4 w-4" />
                  Làm mới
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-[34px] bg-white p-6 shadow-xl shadow-slate-100">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                <Database className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Dữ liệu AI</p>
                <h3 className="text-2xl font-bold">AI sẽ đọc đúng dữ liệu này</h3>
              </div>
            </div>

            <p className="mt-4 leading-7 text-slate-600">
              Sau khi bạn chỉnh sửa tại đây, trang chủ, trang chi tiết và AI sẽ dùng dữ liệu mới ngay trong trình duyệt.
            </p>
          </div>

          <div className="rounded-[34px] bg-white p-6 shadow-xl shadow-slate-100">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-white">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Booking</p>
                <h3 className="text-2xl font-bold">Đơn đặt gần đây</h3>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {data.bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">{booking.itemName}</p>
                      <p className="text-sm text-slate-500">
                        {kindLabel(booking.itemType)} • {booking.people} người
                      </p>
                      {booking.note ? <p className="mt-1 text-sm text-slate-500">{booking.note}</p> : null}
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          booking.status === "Đã xác nhận"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {booking.status}
                      </span>
                      {booking.status !== "Đã xác nhận" ? (
                        <button
                          onClick={() => updateBooking(booking.id, { status: "Đã xác nhận" })}
                          className="mt-2 inline-flex items-center gap-1 rounded-2xl bg-sky-500 px-3 py-2 text-xs font-semibold text-white"
                        >
                          <Check className="h-3 w-3" />
                          Xác nhận
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>
              ))}
              {data.bookings.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-slate-500">
                  Chưa có booking nào.
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {notice ? (
        <div className="fixed bottom-6 right-6 z-50 rounded-2xl bg-slate-900 px-4 py-3 text-sm text-white shadow-2xl">
          {notice}
        </div>
      ) : null}
    </main>
  );
}