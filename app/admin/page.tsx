"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  BadgeInfo,
  BookOpen,
  Check,
  ClipboardCopy,
  Download,
  Edit3,
  Eye,
  FileJson,
  Filter,
  Globe2,
  Layers3,
  LayoutDashboard,
  MapPinned,
  Plus,
  RefreshCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  Ticket,
  UtensilsCrossed,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import {
  type Booking,
  type ContentInput,
  type ContentKind,
  contentLabel,
  kindLabel,
  kindPalette,
  kindRoute,
  slugify,
} from "@/lib/qntai-data";
import { useQntaiStore } from "@/components/QntaiProvider";

type Tab = "dashboard" | "places" | "foods" | "services" | "bookings";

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

const makeDefaultForm = (kind: ContentKind): FormState => {
  const defaults = {
    places: {
      badge: "Nổi bật",
      category: "Biển xanh",
      location: "Hạ Long",
      price: "Miễn phí",
    },
    foods: {
      badge: "Đặc sản",
      category: "Ẩm thực biển",
      location: "Quảng Ninh",
      price: "Liên hệ",
    },
    services: {
      badge: "Đặt ngay",
      category: "Trải nghiệm",
      location: "Hạ Long",
      price: "Liên hệ",
    },
  }[kind];

  return {
    name: "",
    description: "",
    image: "",
    price: defaults.price,
    badge: defaults.badge,
    rating: 4.8,
    highlights: "",
    location: defaults.location,
    category: defaults.category,
    featured: true,
  };
};

function titleOfTab(tab: Tab) {
  switch (tab) {
    case "dashboard":
      return "Tổng quan";
    case "places":
      return "Địa điểm";
    case "foods":
      return "Ẩm thực";
    case "services":
      return "Dịch vụ";
    case "bookings":
      return "Đơn khách";
  }
}

export default function AdminPage() {
  const {
    data,
    ready,
    saveContent,
    deleteContent,
    addBooking,
    updateBooking,
    resetData,
  } = useQntaiStore();

  const [tab, setTab] = useState<Tab>("dashboard");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [currentKind, setCurrentKind] = useState<ContentKind>("places");
  const [form, setForm] = useState<FormState>(makeDefaultForm("places"));
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);

  const currentItems = data[currentKind];

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return currentItems;

    return currentItems.filter((item) => {
      const haystack = [
        item.name,
        item.description,
        item.badge,
        item.location,
        item.category,
        ...item.highlights,
        item.slug,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [currentItems, search]);

  const stats = useMemo(() => {
    const bookings = data.bookings.length;
    const pending = data.bookings.filter(
      (booking) => booking.status === "Chờ xác nhận"
    ).length;

    const avgPlaces =
      data.places.length > 0
        ? data.places.reduce((sum, x) => sum + x.rating, 0) / data.places.length
        : 0;

    const avgFoods =
      data.foods.length > 0
        ? data.foods.reduce((sum, x) => sum + x.rating, 0) / data.foods.length
        : 0;

    const avgServices =
      data.services.length > 0
        ? data.services.reduce((sum, x) => sum + x.rating, 0) / data.services.length
        : 0;

    return {
      places: data.places.length,
      foods: data.foods.length,
      services: data.services.length,
      bookings,
      pending,
      avgPlaces,
      avgFoods,
      avgServices,
    };
  }, [data]);

  const flash = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2200);
  };

  const startCreate = (kind: ContentKind) => {
    setCurrentKind(kind);
    setEditingId(null);
    setForm(makeDefaultForm(kind));
    setTab(kind);
  };

  const startEdit = (item: (typeof currentItems)[number]) => {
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
    setTab(currentKind);
  };

  const clearForm = () => {
    setEditingId(null);
    setForm(makeDefaultForm(currentKind));
  };

  const save = () => {
    if (!form.name.trim() || !form.description.trim()) {
      flash("Vui lòng nhập ít nhất tên và mô tả.");
      return;
    }

    const payload: ContentInput = {
      id: editingId ?? form.id,
      name: form.name.trim(),
      description: form.description.trim(),
      image:
        form.image.trim() ||
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop",
      price: form.price.trim() || "Liên hệ",
      badge: form.badge.trim() || "Mới",
      rating: Number.isFinite(Number(form.rating))
        ? Math.min(5, Math.max(1, Number(form.rating)))
        : 4.8,
      highlights: form.highlights
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      location: form.location.trim() || "Hạ Long",
      category: form.category.trim() || kindLabel(currentKind),
      featured: form.featured,
    };

    saveContent(currentKind, payload);
    flash(editingId ? "Đã cập nhật nội dung." : "Đã thêm nội dung mới.");
    clearForm();
  };

  const removeItem = (kind: ContentKind, id: string) => {
    deleteContent(kind, id);
    if (editingId === id) clearForm();
    flash("Đã xoá mục.");
  };

  const exportJson = async () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "qntai-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    flash("Đã tải file sao lưu JSON.");
  };

  const copyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopied(true);
      flash("Đã sao chép JSON vào clipboard.");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      flash("Không thể sao chép, hãy dùng nút tải JSON.");
    }
  };

  const topBookings = [...data.bookings].slice(0, 8);

  if (!ready) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-white via-sky-50 to-emerald-50 px-6 py-10 text-slate-900">
        <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center rounded-[36px] bg-white/80 shadow-xl backdrop-blur-xl">
          Đang tải trang quản trị...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-sky-50 to-emerald-50 text-slate-900">
      <section className="mx-auto max-w-7xl px-6 py-6 md:px-12">
        <div className="glass rounded-[34px] p-6 shadow-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">
                <ShieldCheck className="h-4 w-4" />
                Admin quyền cao nhất của QNTAI
              </div>

              <h1 className="mt-5 text-4xl font-black md:text-6xl">
                Quản trị toàn bộ website
              </h1>

              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
                Thêm, sửa, xoá địa điểm, ẩm thực, dịch vụ và quản lý đơn khách ngay trong
                một trang duy nhất. Tất cả thay đổi sẽ hiển thị ra website tự động.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:w-[420px]">
              <button
                onClick={exportJson}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-500 px-4 py-3 font-semibold text-white shadow-lg shadow-sky-200 transition hover:scale-[1.01]"
              >
                <Download className="h-4 w-4" />
                Xuất JSON
              </button>

              <button
                onClick={copyJson}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                <ClipboardCopy className="h-4 w-4" />
                {copied ? "Đã sao chép" : "Sao chép dữ liệu"}
              </button>

              <button
                onClick={resetData}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3 font-semibold text-white shadow-lg shadow-emerald-200 transition hover:scale-[1.01]"
              >
                <RefreshCcw className="h-4 w-4" />
                Khôi phục mẫu
              </button>

              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" />
                Về trang chủ
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-4 md:px-12">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <StatCard icon={<MapPinned className="h-5 w-5" />} label="Địa điểm" value={stats.places} />
          <StatCard icon={<UtensilsCrossed className="h-5 w-5" />} label="Ẩm thực" value={stats.foods} />
          <StatCard icon={<Ticket className="h-5 w-5" />} label="Dịch vụ" value={stats.services} />
          <StatCard icon={<Users className="h-5 w-5" />} label="Đơn khách" value={stats.bookings} />
          <StatCard icon={<BadgeInfo className="h-5 w-5" />} label="Chờ duyệt" value={stats.pending} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-6 md:px-12">
        <div className="grid gap-4 md:grid-cols-4">
          <TabButton
            active={tab === "dashboard"}
            onClick={() => setTab("dashboard")}
            icon={<LayoutDashboard className="h-5 w-5" />}
            title="Tổng quan"
            desc="Xem nhanh toàn hệ thống"
          />
          <TabButton
            active={tab === "places"}
            onClick={() => startCreate("places")}
            icon={<MapPinned className="h-5 w-5" />}
            title="Địa điểm"
            desc="Quản lý điểm đến"
          />
          <TabButton
            active={tab === "foods"}
            onClick={() => startCreate("foods")}
            icon={<UtensilsCrossed className="h-5 w-5" />}
            title="Ẩm thực"
            desc="Quản lý món ăn"
          />
          <TabButton
            active={tab === "services"}
            onClick={() => startCreate("services")}
            icon={<Ticket className="h-5 w-5" />}
            title="Dịch vụ"
            desc="Quản lý tour và tiện ích"
          />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-1">
          <TabButton
            active={tab === "bookings"}
            onClick={() => setTab("bookings")}
            icon={<BookOpen className="h-5 w-5" />}
            title="Đơn khách"
            desc="Tiếp nhận và duyệt booking"
          />
        </div>
      </section>

      {tab === "dashboard" ? (
        <section className="mx-auto grid max-w-7xl gap-8 px-6 py-6 md:px-12 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="glass rounded-[34px] p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.3em] text-sky-600">
                  Dữ liệu
                </p>
                <h2 className="mt-2 text-3xl font-black">Nội dung nổi bật</h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm">
                <Eye className="h-4 w-4 text-sky-500" />
                Xem tổng hợp
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <PreviewColumn
                title="Địa điểm"
                kind="places"
                items={data.places.slice(0, 4)}
                onEdit={(item) => {
                  setCurrentKind("places");
                  setTab("places");
                  startEdit(item);
                }}
                onDelete={(id) => removeItem("places", id)}
              />
              <PreviewColumn
                title="Ẩm thực"
                kind="foods"
                items={data.foods.slice(0, 4)}
                onEdit={(item) => {
                  setCurrentKind("foods");
                  setTab("foods");
                  startEdit(item);
                }}
                onDelete={(id) => removeItem("foods", id)}
              />
              <PreviewColumn
                title="Dịch vụ"
                kind="services"
                items={data.services.slice(0, 4)}
                onEdit={(item) => {
                  setCurrentKind("services");
                  setTab("services");
                  startEdit(item);
                }}
                onDelete={(id) => removeItem("services", id)}
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass rounded-[34px] p-6 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500 text-white">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Trạng thái hệ thống</p>
                  <h3 className="text-2xl font-black">Bảng điều khiển nhanh</h3>
                </div>
              </div>

              <div className="mt-5 grid gap-3">
                <QuickStat label="Điểm TB địa điểm" value={stats.avgPlaces.toFixed(1)} />
                <QuickStat label="Điểm TB ẩm thực" value={stats.avgFoods.toFixed(1)} />
                <QuickStat label="Điểm TB dịch vụ" value={stats.avgServices.toFixed(1)} />
              </div>
            </div>

            <div className="glass rounded-[34px] p-6 shadow-xl">
              <h3 className="text-2xl font-black">Hướng dẫn nhanh</h3>
              <div className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
                <GuideItem text="Chọn tab Địa điểm / Ẩm thực / Dịch vụ để thêm nội dung mới." />
                <GuideItem text="Bấm Sửa để cập nhật mục hiện có." />
                <GuideItem text="Bấm Xoá để xoá mục khỏi website ngay." />
                <GuideItem text="Chuyển sang Đơn khách để duyệt booking của khách hàng." />
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {tab !== "dashboard" && tab !== "bookings" ? (
        <section className="mx-auto grid max-w-7xl gap-8 px-6 py-6 md:px-12 xl:grid-cols-[0.96fr_1.04fr]">
          <div className="glass rounded-[34px] p-6 shadow-xl">
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.3em] text-sky-600">
                  {kindLabel(currentKind)}
                </p>
                <h2 className="mt-2 text-3xl font-black">
                  Danh sách {contentLabel(currentKind).toLowerCase()}
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSearch("")}
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm"
                >
                  <X className="h-4 w-4" />
                  Bỏ lọc
                </button>
                <div className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm">
                  {filteredItems.length} mục
                </div>
              </div>
            </div>

            <div className="mb-5 flex items-center gap-3 rounded-[28px] bg-white p-4 shadow-sm">
              <Search className="h-5 w-5 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm theo tên, mô tả, slug, thẻ..."
                className="w-full bg-transparent outline-none placeholder:text-slate-400"
              />
              <Filter className="h-5 w-5 text-slate-400" />
            </div>

            <div className="space-y-4">
              {filteredItems.map((item) => {
                const palette = kindPalette(currentKind);

                return (
                  <article
                    key={item.id}
                    className="overflow-hidden rounded-[28px] border border-white bg-white shadow-lg"
                  >
                    <div className="grid gap-0 md:grid-cols-[170px_1fr]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-52 w-full object-cover md:h-full"
                      />
                      <div className="p-5">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div
                              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${palette.soft} ${palette.text}`}
                            >
                              {item.badge}
                            </div>
                            <h3 className="mt-3 text-2xl font-black">{item.name}</h3>
                            <p className="mt-1 text-sm text-slate-500">
                              {item.location} • {item.category}
                            </p>
                          </div>

                          <div className="inline-flex items-center gap-1 text-sm font-bold text-amber-500">
                            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                            {item.rating.toFixed(1)}
                          </div>
                        </div>

                        <p className="mt-4 line-clamp-3 leading-7 text-slate-600">
                          {item.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.highlights.slice(0, 4).map((h) => (
                            <span
                              key={h}
                              className={`rounded-full px-3 py-1 text-xs font-medium ${palette.soft} ${palette.text}`}
                            >
                              {h}
                            </span>
                          ))}
                        </div>

                        <div className="mt-5 flex flex-wrap items-center gap-3">
                          <button
                            onClick={() => startEdit(item)}
                            className="inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-200"
                          >
                            <Edit3 className="h-4 w-4" />
                            Sửa
                          </button>

                          <button
                            onClick={() => removeItem(currentKind, item.id)}
                            className="inline-flex items-center gap-2 rounded-2xl border border-rose-100 bg-white px-4 py-3 text-sm font-semibold text-rose-600 shadow-sm"
                          >
                            <Trash2 className="h-4 w-4" />
                            Xoá
                          </button>

                          <Link
                            href={`${kindRoute(currentKind)}?slug=${item.slug}`}
                            className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200"
                          >
                            <Eye className="h-4 w-4" />
                            Xem web
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}

              {filteredItems.length === 0 ? (
                <div className="rounded-[28px] border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
                  Chưa có dữ liệu phù hợp.
                </div>
              ) : null}
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass rounded-[34px] p-6 shadow-xl">
              <div className="flex items-center gap-3">
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${kindPalette(currentKind).main} text-white`}>
                  <Plus className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">
                    {editingId ? "Chỉnh sửa mục" : "Thêm mục mới"}
                  </p>
                  <h3 className="text-2xl font-black">
                    Form {kindLabel(currentKind).toLowerCase()}
                  </h3>
                </div>
              </div>

              <div className="mt-5 grid gap-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <Field
                    label="Tên"
                    value={form.name}
                    onChange={(value) => setForm((prev) => ({ ...prev, name: value }))}
                    placeholder="Tên hiển thị"
                  />
                  <Field
                    label="Giá / trạng thái"
                    value={form.price}
                    onChange={(value) => setForm((prev) => ({ ...prev, price: value }))}
                    placeholder="Miễn phí / Liên hệ / 250.000đ"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <Field
                    label="Badge"
                    value={form.badge}
                    onChange={(value) => setForm((prev) => ({ ...prev, badge: value }))}
                    placeholder="Nổi bật / Đặt ngay / Hot..."
                  />
                  <Field
                    label="Địa điểm"
                    value={form.location}
                    onChange={(value) => setForm((prev) => ({ ...prev, location: value }))}
                    placeholder="Hạ Long / Cô Tô / Uông Bí..."
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <Field
                    label="Danh mục"
                    value={form.category}
                    onChange={(value) => setForm((prev) => ({ ...prev, category: value }))}
                    placeholder="Biển xanh / Hải sản / Tour..."
                  />
                  <Field
                    label="Đánh giá"
                    value={String(form.rating)}
                    onChange={(value) =>
                      setForm((prev) => ({
                        ...prev,
                        rating: Number(value),
                      }))
                    }
                    placeholder="4.8"
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                  />
                </div>

                <Field
                  label="Slug (tự động)"
                  value={slugify(form.name || "ten-muc")}
                  onChange={() => {}}
                  placeholder="Slug sẽ tự sinh theo tên"
                  readOnly
                />

                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, description: e.target.value }))
                  }
                  placeholder="Mô tả chi tiết..."
                  rows={5}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-sky-500"
                />

                <textarea
                  value={form.highlights}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, highlights: e.target.value }))
                  }
                  placeholder="Điểm nổi bật, ngăn cách bằng dấu phẩy"
                  rows={3}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-sky-500"
                />

                <Field
                  label="Link ảnh"
                  value={form.image}
                  onChange={(value) => setForm((prev) => ({ ...prev, image: value }))}
                  placeholder="Dán link ảnh ở đây"
                />

                <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, featured: e.target.checked }))
                    }
                    className="h-4 w-4"
                  />
                  <span className="font-medium text-slate-700">Đánh dấu nổi bật</span>
                </label>

                <div className="grid gap-3 md:grid-cols-2">
                  <button
                    onClick={save}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-500 px-4 py-4 font-bold text-white shadow-lg shadow-sky-200 transition hover:scale-[1.01]"
                  >
                    <Check className="h-5 w-5" />
                    {editingId ? "Cập nhật" : "Thêm mới"}
                  </button>

                  <button
                    onClick={clearForm}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-4 font-bold text-slate-700 shadow-sm transition hover:bg-slate-50"
                  >
                    <RefreshCcw className="h-5 w-5" />
                    Làm mới form
                  </button>
                </div>

                <div className="rounded-[24px] bg-slate-50 p-4 text-sm leading-7 text-slate-600">
                  <p className="font-bold text-slate-900">Gợi ý:</p>
                  <p>
                    Chỉ cần nhập tên, mô tả, ảnh và dữ liệu cơ bản. Slug sẽ được tự sinh từ
                    tên. Mọi thay đổi sẽ phản ánh ra trang chủ, trang chi tiết và AI.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass rounded-[34px] p-6 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                  <Globe2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Liên kết web</p>
                  <h3 className="text-2xl font-black">Điều hướng nhanh</h3>
                </div>
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-2">
                <Link className="rounded-2xl bg-white px-4 py-3 shadow-sm" href="/">
                  Trang chủ
                </Link>
                <Link className="rounded-2xl bg-white px-4 py-3 shadow-sm" href="/ai">
                  Trang AI
                </Link>
                <Link className="rounded-2xl bg-white px-4 py-3 shadow-sm" href="/dia-diem">
                  Địa điểm
                </Link>
                <Link className="rounded-2xl bg-white px-4 py-3 shadow-sm" href="/am-thuc">
                  Ẩm thực
                </Link>
                <Link className="rounded-2xl bg-white px-4 py-3 shadow-sm" href="/dich-vu">
                  Dịch vụ
                </Link>
                <Link className="rounded-2xl bg-white px-4 py-3 shadow-sm" href="/luu-niem">
                  Lưu niệm
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {tab === "bookings" ? (
        <section className="mx-auto grid max-w-7xl gap-8 px-6 py-6 md:px-12 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="glass rounded-[34px] p-6 shadow-xl">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-white">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Đơn khách</p>
                <h2 className="text-3xl font-black">Tiếp nhận booking</h2>
              </div>
            </div>

            <p className="text-sm leading-7 text-slate-600">
              Khu vực này dùng để duyệt các đơn đặt từ website. Bạn có thể xác nhận hoặc
              để trạng thái chờ.
            </p>

            <div className="mt-5 rounded-[24px] bg-white p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-sky-500" />
                <p className="font-semibold">Tổng đơn: {data.bookings.length}</p>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <BadgeInfo className="h-5 w-5 text-amber-500" />
                <p className="font-semibold">Chờ duyệt: {stats.pending}</p>
              </div>
            </div>
          </div>

          <div className="glass rounded-[34px] p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.3em] text-sky-600">
                  Danh sách booking
                </p>
                <h2 className="mt-2 text-3xl font-black">Đơn gần đây</h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm">
                <Ticket className="h-4 w-4 text-amber-500" />
                {topBookings.length} hiển thị
              </div>
            </div>

            <div className="space-y-4">
              {topBookings.map((booking) => (
                <BookingCard
                  key={booking.id}
                  booking={booking}
                  onApprove={() =>
                    updateBooking(booking.id, { status: "Đã xác nhận" })
                  }
                  onPend={() =>
                    updateBooking(booking.id, { status: "Chờ xác nhận" })
                  }
                />
              ))}

              {topBookings.length === 0 ? (
                <div className="rounded-[28px] border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
                  Chưa có booking nào.
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {notice ? (
        <div className="fixed bottom-6 right-6 z-50 rounded-2xl bg-slate-900 px-4 py-3 text-sm text-white shadow-2xl">
          {notice}
        </div>
      ) : null}
    </main>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="glass rounded-[28px] p-5 shadow-lg">
      <div className="flex items-center justify-between text-slate-500">
        <span className="text-sm font-medium">{label}</span>
        <span className="rounded-2xl bg-sky-50 p-2 text-sky-600">{icon}</span>
      </div>
      <p className="mt-5 text-4xl font-black text-slate-900">{value}</p>
    </div>
  );
}

function QuickStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] bg-white p-4 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-black text-slate-900">{value}</p>
    </div>
  );
}

function GuideItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3 rounded-[20px] bg-white p-4 shadow-sm">
      <Check className="mt-0.5 h-5 w-5 text-emerald-500" />
      <p>{text}</p>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  title,
  desc,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`glass rounded-[30px] p-5 text-left shadow-lg transition hover:-translate-y-1 ${
        active ? "ring-2 ring-sky-500" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-sky-50 p-3 text-sky-600">{icon}</div>
        <div>
          <h3 className="text-2xl font-black">{title}</h3>
          <p className="text-sm text-slate-600">{desc}</p>
        </div>
      </div>
    </button>
  );
}

function PreviewColumn({
  title,
  items,
  kind,
  onEdit,
  onDelete,
}: {
  title: string;
  kind: ContentKind;
  items: {
    id: string;
    name: string;
    description: string;
    image: string;
    price: string;
    slug: string;
    location: string;
    category: string;
    badge: string;
    rating: number;
    highlights: string[];
  }[];
  onEdit: (item: (typeof items)[number]) => void;
  onDelete: (id: string) => void;
}) {
  const palette = kindPalette(kind);

  return (
    <div className="rounded-[30px] bg-slate-50 p-4">
      <div className="mb-4 flex items-center justify-between">
        <h4 className="text-xl font-black text-slate-900">{title}</h4>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${palette.soft} ${palette.text}`}>
          {items.length}
        </span>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="rounded-[24px] bg-white p-3 shadow-sm">
            <div className="flex gap-3">
              <img
                src={item.image}
                alt={item.name}
                className="h-20 w-20 rounded-2xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h5 className="truncate text-lg font-black">{item.name}</h5>
                    <p className="truncate text-xs text-slate-500">
                      {item.location} • {item.category}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-amber-500">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {item.rating.toFixed(1)}
                  </div>
                </div>

                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>

                <div className="mt-3 flex items-center gap-2">
                  <button
                    onClick={() => onEdit(item)}
                    className="inline-flex items-center gap-1 rounded-2xl bg-sky-500 px-3 py-2 text-xs font-semibold text-white"
                  >
                    <Edit3 className="h-3 w-3" />
                    Sửa
                  </button>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="inline-flex items-center gap-1 rounded-2xl border border-rose-100 bg-white px-3 py-2 text-xs font-semibold text-rose-600"
                  >
                    <Trash2 className="h-3 w-3" />
                    Xoá
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {items.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-slate-300 bg-white p-5 text-center text-sm text-slate-500">
            Chưa có dữ liệu
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  step,
  min,
  max,
  readOnly,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
  step?: string;
  min?: string;
  max?: string;
  readOnly?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>
      <input
        type={type}
        value={value}
        readOnly={readOnly}
        step={step}
        min={min}
        max={max}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-sky-500"
      />
    </label>
  );
}

function BookingCard({
  booking,
  onApprove,
  onPend,
}: {
  booking: Booking;
  onApprove: () => void;
  onPend: () => void;
}) {
  const approved = booking.status === "Đã xác nhận";

  return (
    <div className="rounded-[28px] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="text-xl font-black">{booking.itemName}</h4>
          <p className="mt-1 text-sm text-slate-500">
            {kindLabel(booking.itemType)} • {booking.people} người
          </p>
          <p className="mt-2 text-sm text-slate-600">
            {booking.note || "Không có ghi chú"}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            approved ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
          }`}
        >
          {booking.status}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-3">
        {approved ? (
          <button
            onClick={onPend}
            className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200"
          >
            <X className="h-4 w-4" />
            Đưa về chờ
          </button>
        ) : (
          <button
            onClick={onApprove}
            className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200"
          >
            <Check className="h-4 w-4" />
            Xác nhận
          </button>
        )}
      </div>
    </div>
  );
}