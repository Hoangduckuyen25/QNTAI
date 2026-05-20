"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Search,
  Sparkles,
  Star,
  Ticket,
  X,
} from "lucide-react";
import {
  ContentKind,
  contentLabel,
  kindPalette,
  kindRoute,
  type ContentItem,
} from "@/lib/qntai-data";
import { useQntaiStore } from "@/components/QntaiProvider";

type Props = {
  kind: ContentKind;
  title: string;
  subtitle: string;
  heroTag: string;
  heroImage: string;
  heroDescription: string;
  slug?: string;
};

type BookingFormState = {
  customerName: string;
  phone: string;
  people: string;
  note: string;
};

export default function TravelSectionPage({
  kind,
  title,
  subtitle,
  heroTag,
  heroImage,
  heroDescription,
  slug,
}: Props) {
  const { data, ready, addBooking } = useQntaiStore();
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");

  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ContentItem | null>(null);
  const [bookingForm, setBookingForm] = useState<BookingFormState>({
    customerName: "",
    phone: "",
    people: "2",
    note: "",
  });

  const palette = kindPalette(kind);
  const baseHref = kindRoute(kind);
  const items = data[kind];

  const activeItem = useMemo(() => {
    if (!slug) return undefined;
    return items.find((item) => item.slug === slug);
  }, [items, slug]);

  const filtered = useMemo(() => {
    if (activeItem) return [];
    const q = query.trim().toLowerCase();
    if (!q) return items;

    return items.filter((item) => {
      const haystack = [
        item.name,
        item.description,
        item.badge,
        item.category,
        item.location,
        ...item.highlights,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [items, query, activeItem]);

  const stats = useMemo(() => {
    const count = items.length;
    const featured = items.filter((item) => item.featured).length;
    const average =
      count === 0 ? 0 : items.reduce((sum, item) => sum + item.rating, 0) / count;

    return { count, featured, average };
  }, [items]);

  const openBooking = (item: ContentItem) => {
    setSelectedItem(item);
    setBookingForm({
      customerName: "",
      phone: "",
      people: "2",
      note: `Mình muốn đặt ${item.name}`,
    });
    setBookingOpen(true);
  };

  const closeBooking = () => {
    setBookingOpen(false);
    setSelectedItem(null);
  };

  const submitBooking = () => {
    if (!selectedItem) return;

    const customerName = bookingForm.customerName.trim();
    const phone = bookingForm.phone.trim();
    const people = Math.max(1, Number(bookingForm.people) || 2);
    const note = bookingForm.note.trim();

    if (!customerName || !phone) {
      setNotice("Vui lòng nhập tên và số điện thoại.");
      window.setTimeout(() => setNotice(""), 2200);
      return;
    }

    addBooking({
      itemType: kind,
      itemName: selectedItem.name,
      people,
      note: `Khách: ${customerName} | SĐT: ${phone} | Ghi chú: ${note || "Không có"}`,
      status: "Chờ xác nhận",
    });

    setNotice("Đã gửi đơn đến admin thành công.");
    closeBooking();
    window.setTimeout(() => setNotice(""), 2500);
  };

  const handleBookClick = (item: ContentItem) => {
    openBooking(item);
  };

  const related = useMemo(() => {
    if (!activeItem) return [];
    return items.filter((x) => x.slug !== activeItem.slug).slice(0, 3);
  }, [items, activeItem]);

  if (!ready) {
    return (
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 text-slate-500">
          Đang tải dữ liệu...
        </div>
      </main>
    );
  }

  if (activeItem) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-white via-sky-50 to-emerald-50 text-slate-900">
        <section className="mx-auto max-w-7xl px-6 py-8 md:px-12">
          <div className="mb-8 flex items-center justify-between">
            <Link
              href={baseHref}
              className="inline-flex items-center gap-2 rounded-2xl border border-sky-200 bg-white/80 px-4 py-3 shadow-sm backdrop-blur"
            >
              <ArrowLeft className="h-4 w-4" />
              Về danh sách
            </Link>

            <Link
              href="/ai"
              className="inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-4 py-3 font-semibold text-white shadow-lg shadow-sky-200"
            >
              Mở AI
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <div
                className={`mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm shadow-sm ${palette.soft} ${palette.text}`}
              >
                <Sparkles className="h-4 w-4" />
                {contentLabel(kind)}
              </div>

              <h1 className="text-5xl font-bold leading-tight md:text-7xl">
                {activeItem.name}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-2 shadow-sm ring-1 ring-slate-100">
                  <MapPin className="h-4 w-4 text-sky-500" />
                  {activeItem.location}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-2 shadow-sm ring-1 ring-slate-100">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {activeItem.rating.toFixed(1)}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-2 shadow-sm ring-1 ring-slate-100">
                  <Ticket className="h-4 w-4 text-emerald-500" />
                  {activeItem.price}
                </span>
              </div>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                {activeItem.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {activeItem.highlights.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full px-4 py-2 text-sm font-medium ${palette.soft} ${palette.text}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleBookClick(activeItem)}
                  className={`rounded-2xl px-6 py-4 font-semibold text-white transition ${palette.main} ${palette.mainHover}`}
                >
                  Đặt ngay
                </button>
                <Link
                  href="/ai"
                  className="rounded-2xl border border-slate-200 bg-white px-6 py-4 font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Hỏi AI
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-[36px] border border-white/70 bg-white shadow-2xl shadow-sky-100">
              <img
                src={activeItem.image}
                alt={activeItem.name}
                className="h-[380px] w-full object-cover"
              />
              <div className="p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-sky-50 p-5">
                    <p className="text-sm text-slate-500">Điểm nổi bật</p>
                    <p className="mt-2 text-lg font-bold text-slate-900">
                      {activeItem.highlights[0] ?? "Nội dung nổi bật"}
                    </p>
                  </div>
                  <div className="rounded-3xl bg-emerald-50 p-5">
                    <p className="text-sm text-slate-500">Gợi ý AI</p>
                    <p className="mt-2 text-lg font-bold text-slate-900">
                      Phù hợp cho chuyến đi biển Hạ Long
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {related.length > 0 ? (
          <section className="mx-auto max-w-7xl px-6 py-10 md:px-12">
            <div className="mb-6 flex items-end justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
                  Gợi ý tiếp theo
                </p>
                <h3 className="mt-2 text-3xl font-bold">Nội dung liên quan</h3>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {related.map((rel) => (
                <article
                  key={rel.id}
                  className="overflow-hidden rounded-[28px] bg-white shadow-lg ring-1 ring-slate-100"
                >
                  <img
                    src={rel.image}
                    alt={rel.name}
                    className="h-52 w-full object-cover"
                  />
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-xl font-bold">{rel.name}</h4>
                      <span className="text-sm text-amber-500">
                        {rel.rating.toFixed(1)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-500">{rel.price}</p>
                    <button
                      type="button"
                      onClick={() => handleBookClick(rel)}
                      className={`mt-4 inline-flex rounded-2xl px-4 py-3 font-semibold text-white ${palette.main} ${palette.mainHover}`}
                    >
                      Đặt ngay
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {notice ? (
          <div className="fixed bottom-6 right-6 z-50 rounded-2xl bg-slate-900 px-4 py-3 text-sm text-white shadow-2xl">
            {notice}
          </div>
        ) : null}

        {bookingOpen && selectedItem ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4 py-6 backdrop-blur-sm">
            <div className="w-full max-w-2xl overflow-hidden rounded-[34px] bg-white shadow-2xl">
              <div className="flex items-start justify-between border-b border-slate-100 p-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
                    Đặt ngay
                  </p>
                  <h3 className="mt-2 text-3xl font-black">{selectedItem.name}</h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Đơn sẽ được lưu vào trang admin của bạn.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeBooking}
                  className="rounded-2xl bg-slate-100 p-3 text-slate-500"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid gap-6 p-6 md:grid-cols-[160px_1fr]">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  className="h-40 w-full rounded-[24px] object-cover"
                />

                <div className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-sm font-semibold text-slate-700">
                        Họ và tên
                      </span>
                      <input
                        value={bookingForm.customerName}
                        onChange={(e) =>
                          setBookingForm((prev) => ({
                            ...prev,
                            customerName: e.target.value,
                          }))
                        }
                        placeholder="Nhập tên của bạn"
                        className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:border-sky-500"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm font-semibold text-slate-700">
                        Số điện thoại
                      </span>
                      <input
                        value={bookingForm.phone}
                        onChange={(e) =>
                          setBookingForm((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        placeholder="Nhập số điện thoại"
                        className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:border-sky-500"
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-sm font-semibold text-slate-700">
                        Số người
                      </span>
                      <input
                        type="number"
                        min="1"
                        value={bookingForm.people}
                        onChange={(e) =>
                          setBookingForm((prev) => ({
                            ...prev,
                            people: e.target.value,
                          }))
                        }
                        className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:border-sky-500"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm font-semibold text-slate-700">
                        Ghi chú
                      </span>
                      <input
                        value={bookingForm.note}
                        onChange={(e) =>
                          setBookingForm((prev) => ({
                            ...prev,
                            note: e.target.value,
                          }))
                        }
                        placeholder="Ví dụ: đi gia đình, cần tư vấn giờ đẹp..."
                        className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:border-sky-500"
                      />
                    </label>
                  </div>

                  <div className="rounded-[24px] bg-slate-50 p-4 text-sm text-slate-600">
                    <p className="font-semibold text-slate-900">Tóm tắt</p>
                    <p className="mt-1">
                      {selectedItem.name} • {selectedItem.price} • {contentLabel(kind)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-slate-100 p-6 md:flex-row">
                <button
                  type="button"
                  onClick={submitBooking}
                  className={`flex-1 rounded-2xl px-5 py-4 font-semibold text-white transition ${palette.main} ${palette.mainHover}`}
                >
                  Gửi đơn cho admin
                </button>
                <button
                  type="button"
                  onClick={closeBooking}
                  className="rounded-2xl border border-slate-200 bg-white px-5 py-4 font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Hủy
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-sky-50 to-emerald-50 text-slate-900">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.18),transparent_35%),radial-gradient(circle_at_top_right,rgba(34,197,94,0.14),transparent_32%),radial-gradient(circle_at_bottom,rgba(250,204,21,0.10),transparent_30%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-8 md:px-12">
          <div className="mb-8 flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-2xl border border-sky-200 bg-white/80 px-4 py-3 shadow-sm backdrop-blur"
            >
              <ArrowLeft className="h-4 w-4" />
              Về trang chủ
            </Link>

            <Link
              href="/ai"
              className="inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-4 py-3 font-semibold text-white shadow-lg shadow-sky-200"
            >
              Mở AI
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="max-w-2xl">
              <div
                className={`mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm shadow-sm ${palette.soft} ${palette.text}`}
              >
                <Sparkles className="h-4 w-4" />
                {heroTag}
              </div>

              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                {subtitle}
              </p>

              <h1 className="mt-4 text-5xl font-bold leading-tight md:text-7xl">
                {title}
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                {heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <div className="rounded-full bg-sky-500 px-4 py-2 text-sm font-medium text-white">
                  Biển xanh
                </div>
                <div className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-medium text-white">
                  Dễ đặt
                </div>
                <div className="rounded-full bg-amber-400 px-4 py-2 text-sm font-medium text-white">
                  Tươi sáng
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[36px] border border-white/70 bg-white/80 p-5 shadow-2xl shadow-sky-100 backdrop-blur">
              <div className="overflow-hidden rounded-[30px]">
                <img
                  src={heroImage}
                  alt={title}
                  className="h-[340px] w-full object-cover"
                />
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-sky-100">
                  <p className="text-sm text-slate-500">Số mục</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">
                    {stats.count}
                  </p>
                </div>

                <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
                  <p className="text-sm text-slate-500">Nổi bật</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">
                    {stats.featured}
                  </p>
                </div>

                <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-amber-100">
                  <p className="text-sm text-slate-500">Điểm TB</p>
                  <p className="mt-2 inline-flex items-center gap-1 text-2xl font-bold text-slate-900">
                    <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                    {stats.average.toFixed(1)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 md:px-12">
        <div className="flex flex-col gap-4 rounded-[30px] border border-sky-100 bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-2xl ${palette.main} text-white`}
            >
              <Search className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Tìm nhanh</p>
              <p className="font-semibold text-slate-900">
                Tìm {contentLabel(kind).toLowerCase()} theo tên, mô tả, thẻ, địa điểm
              </p>
            </div>
          </div>

          <div className="flex-1 md:max-w-xl">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Tìm ${contentLabel(kind).toLowerCase()}...`}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none placeholder:text-slate-400 focus:border-sky-300"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-6 pb-24 md:px-12">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
              Nội dung từ admin
            </p>
            <h2 className="mt-3 text-4xl font-bold">
              Danh sách {contentLabel(kind).toLowerCase()}
            </h2>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-[30px] border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
            Chưa có dữ liệu phù hợp. Hãy thêm nội dung từ trang quản trị.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-[30px] border border-white bg-white shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-64 w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  <div
                    className={`absolute left-4 top-4 rounded-full px-3 py-2 text-sm font-medium ${palette.soft} ${palette.text}`}
                  >
                    {item.badge}
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h3 className="text-2xl font-bold text-slate-900">{item.name}</h3>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-amber-500">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      {item.rating.toFixed(1)}
                    </span>
                  </div>

                  <p className="text-sm text-slate-500">
                    {item.location} • {item.category}
                  </p>

                  <p className="mt-3 leading-7 text-slate-600">{item.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.highlights.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-3 py-1 text-xs font-medium ${palette.soft} ${palette.text}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex gap-3">
                    <button
                      type="button"
                      onClick={() => handleBookClick(item)}
                      className={`flex-1 rounded-2xl px-4 py-3 text-center font-semibold text-white transition ${palette.main} ${palette.mainHover}`}
                    >
                      Đặt ngay
                    </button>
                    <Link
                      href={`${baseHref}?slug=${item.slug}`}
                      className="rounded-2xl border border-slate-200 px-4 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      Chi tiết
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 md:px-12">
        <div className="rounded-[36px] bg-gradient-to-r from-sky-500 via-emerald-500 to-amber-400 p-[1px] shadow-2xl">
          <div className="rounded-[35px] bg-white p-8 md:p-10">
            <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
                  QNTAI Assistant
                </p>
                <h3 className="mt-3 text-4xl font-bold">
                  AI gợi ý đúng nội dung admin đang quản lý
                </h3>
                <p className="mt-5 max-w-xl leading-8 text-slate-600">
                  Chỉ cần nhập ngân sách, số người hoặc nhu cầu của chuyến đi,
                  AI sẽ đề xuất địa điểm, món ăn hoặc dịch vụ phù hợp nhất.
                </p>
              </div>

              <div className="rounded-[30px] bg-slate-50 p-6 ring-1 ring-slate-100">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${palette.main} text-white`}
                  >
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">AI hỗ trợ</p>
                    <h4 className="text-xl font-semibold text-slate-900">
                      Gợi ý tức thì
                    </h4>
                  </div>
                </div>

                <div className="mt-5 space-y-3 text-sm text-slate-600">
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    • Gợi ý theo thời tiết và ngân sách
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    • Gợi ý theo nhóm đi cùng
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    • Dùng dữ liệu từ trang quản trị
                  </div>
                </div>

                <Link
                  href="/ai"
                  className={`mt-5 block rounded-2xl px-4 py-3 text-center font-semibold text-white transition ${palette.main} ${palette.mainHover}`}
                >
                  Mở AI hỗ trợ
                </Link>
              </div>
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