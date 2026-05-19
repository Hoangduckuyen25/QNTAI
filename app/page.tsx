"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  Globe2,
  MapPinned,
  Menu,
  ShoppingBag,
  Sparkles,
  Ticket,
  UtensilsCrossed,
  SunMedium,
  Waves,
  Star,
  ShieldCheck,
} from "lucide-react";

import { kindPalette } from "@/lib/qntai-data";
import { useQntaiStore } from "@/components/QntaiProvider";

export default function Home() {
  const { data, ready } = useQntaiStore();

  const featureCards = [
    {
      title: "Địa điểm",
      desc: "Khám phá những nơi đẹp nhất tại Hạ Long và Quảng Ninh.",
      href: "/dia-diem",
      icon: <MapPinned className="h-6 w-6" />,
      kind: "places" as const,
    },
    {
      title: "Ẩm thực",
      desc: "Đặc sản biển, món ngon và quán ăn nổi bật.",
      href: "/am-thuc",
      icon: <UtensilsCrossed className="h-6 w-6" />,
      kind: "foods" as const,
    },
    {
      title: "Dịch vụ",
      desc: "Tour, du thuyền, xe điện và trải nghiệm du lịch.",
      href: "/dich-vu",
      icon: <Ticket className="h-6 w-6" />,
      kind: "services" as const,
    },
    {
      title: "QNTAI AI",
      desc: "AI du lịch thông minh hỗ trợ 24/7.",
      href: "/ai",
      icon: <Bot className="h-6 w-6" />,
      kind: "services" as const,
    },
    {
      title: "Lưu niệm",
      desc: "Quà tặng và đặc sản mang đậm chất Hạ Long.",
      href: "/luu-niem",
      icon: <ShoppingBag className="h-6 w-6" />,
      kind: "foods" as const,
    },
  ];

  if (!ready) {
    return (
      <main className="min-h-screen flex items-center justify-center text-slate-600">
        Đang tải QNTAI...
      </main>
    );
  }

  const topPlaces = data.places.slice(0, 3);
  const topFoods = data.foods.slice(0, 3);
  const topServices = data.services.slice(0, 3);

  return (
    <main className="min-h-screen overflow-hidden text-slate-900">
      {/* BACKGROUND EFFECT */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.15),transparent_30%),radial-gradient(circle_at_top_right,rgba(34,197,94,0.12),transparent_30%),radial-gradient(circle_at_bottom,rgba(250,204,21,0.10),transparent_30%)]" />

      {/* NAVBAR */}
      <section className="relative mx-auto max-w-7xl px-6 pt-6 md:px-12">
        <nav className="glass flex items-center justify-between rounded-[32px] px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-500 to-emerald-500 text-white shadow-lg">
              <Sparkles className="h-6 w-6" />
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-sky-600">
                AI Tourism Platform
              </p>

              <h1 className="text-2xl font-black">
                QNTAI-Quảng Ninh Travel AI
              </h1>
            </div>
          </div>

          <div className="hidden items-center gap-7 text-sm font-medium text-slate-700 md:flex">
            <Link href="/dia-diem" className="hover:text-sky-600 transition">
              Địa điểm
            </Link>

            <Link href="/am-thuc" className="hover:text-sky-600 transition">
              Ẩm thực
            </Link>

            <Link href="/dich-vu" className="hover:text-sky-600 transition">
              Dịch vụ
            </Link>

            <Link href="/ai" className="hover:text-sky-600 transition">
              AI
            </Link>

            <Link href="/admin" className="hover:text-sky-600 transition">
              Admin
            </Link>
          </div>

          <button className="glass rounded-2xl p-3 md:hidden">
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </section>

      {/* HERO */}
      <section className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center md:px-12">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/75 px-5 py-3 text-sm font-medium text-sky-700 shadow-lg backdrop-blur-xl">
            <Globe2 className="h-4 w-4" />
            Nền tảng du lịch thông minh của Quảng Ninh
          </div>

          <h2 className="mt-7 text-5xl font-black leading-tight md:text-7xl">
            Khám Phá
            <br />
            <span className="gradient-text">Hạ Long</span>
            <br />
            Cùng AI
          </h2>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-700">
            Website du lịch thế hệ mới kết hợp AI, dữ liệu du lịch và trải nghiệm hiện đại
            trong cùng một nền tảng.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/ai"
              className="travel-btn inline-flex items-center gap-2"
            >
              Khám phá AI
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              href="/admin"
              className="glass rounded-2xl px-6 py-4 font-semibold text-slate-800 transition hover:scale-[1.02]"
            >
              Quản trị hệ thống
            </Link>
          </div>

          {/* STATS */}
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="glass rounded-3xl p-5">
              <p className="text-sm text-slate-500">Địa điểm</p>
              <h3 className="mt-2 text-3xl font-black">
                {data.places.length}
              </h3>
            </div>

            <div className="glass rounded-3xl p-5">
              <p className="text-sm text-slate-500">Ẩm thực</p>
              <h3 className="mt-2 text-3xl font-black">
                {data.foods.length}
              </h3>
            </div>

            <div className="glass rounded-3xl p-5">
              <p className="text-sm text-slate-500">Dịch vụ</p>
              <h3 className="mt-2 text-3xl font-black">
                {data.services.length}
              </h3>
            </div>
          </div>
        </div>

        {/* HERO RIGHT */}
        <div className="glass rounded-[40px] p-7 shadow-2xl">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-[28px] bg-sky-500 p-6 text-white shadow-xl">
              <MapPinned className="h-7 w-7" />

              <h3 className="mt-5 text-xl font-bold">
                Đi đâu?
              </h3>

              <p className="mt-3 text-sm text-white/90">
                Vịnh Hạ Long, đảo Cô Tô, Yên Tử và nhiều nơi nổi bật khác.
              </p>
            </div>

            <div className="rounded-[28px] bg-emerald-500 p-6 text-white shadow-xl">
              <UtensilsCrossed className="h-7 w-7" />

              <h3 className="mt-5 text-xl font-bold">
                Ăn gì?
              </h3>

              <p className="mt-3 text-sm text-white/90">
                Chả mực, sam biển, bún bề bề và hải sản tươi sống.
              </p>
            </div>

            <div className="rounded-[28px] bg-yellow-400 p-6 text-white shadow-xl">
              <Ticket className="h-7 w-7" />

              <h3 className="mt-5 text-xl font-bold">
                Trải nghiệm
              </h3>

              <p className="mt-3 text-sm text-white/90">
                Tour du thuyền, kayak, nghỉ dưỡng và vui chơi biển.
              </p>
            </div>

            <div className="rounded-[28px] bg-white/80 p-6 backdrop-blur-xl">
              <Bot className="h-7 w-7 text-sky-500" />

              <h3 className="mt-5 text-xl font-bold">
                AI thông minh
              </h3>

              <p className="mt-3 text-sm text-slate-600">
                AI hỗ trợ lịch trình, chi phí và gợi ý cá nhân hóa.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-[30px] bg-gradient-to-r from-sky-500 via-emerald-500 to-yellow-400 p-[1px]">
            <div className="rounded-[29px] bg-white/90 p-5 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <SunMedium className="h-5 w-5 text-yellow-500" />

                <p className="font-bold">
                  Thiết kế lấy cảm hứng từ biển Hạ Long
                </p>
              </div>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Giao diện sáng, hiện đại và mang cảm giác thư giãn như một ứng dụng du lịch cao cấp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE CARDS */}
      <section className="mx-auto max-w-7xl px-6 py-6 md:px-12">
        <div className="grid gap-5 md:grid-cols-5">
          {featureCards.map((card) => {
            const palette = kindPalette(card.kind);

            return (
              <Link
                key={card.title}
                href={card.href}
                className="glass hover-card rounded-[32px] p-6"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${palette.main} text-white shadow-lg`}
                >
                  {card.icon}
                </div>

                <h3 className="mt-5 text-2xl font-black">
                  {card.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {card.desc}
                </p>

                <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-sky-600">
                  Mở ngay
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-12">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-sky-600">
              Quản lý bởi admin
            </p>

            <h3 className="mt-3 text-5xl font-black">
              Nội dung nổi bật
            </h3>
          </div>

          <Link
            href="/admin"
            className="glass rounded-2xl px-5 py-3 font-semibold"
          >
            Mở Admin
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <PreviewColumn
            title="Địa điểm nổi bật"
            items={topPlaces}
            href="/dia-diem"
            kind="places"
          />

          <PreviewColumn
            title="Ẩm thực nổi bật"
            items={topFoods}
            href="/am-thuc"
            kind="foods"
          />

          <PreviewColumn
            title="Dịch vụ nổi bật"
            items={topServices}
            href="/dich-vu"
            kind="services"
          />
        </div>
      </section>

      {/* AI SECTION */}
      <section className="mx-auto max-w-7xl px-6 pb-24 md:px-12">
        <div className="rounded-[40px] bg-gradient-to-r from-sky-500 via-emerald-500 to-yellow-400 p-[1px] shadow-2xl">
          <div className="rounded-[39px] bg-white/90 p-10 backdrop-blur-xl">
            <div className="grid gap-10 md:grid-cols-2 md:items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.35em] text-sky-600">
                  QNTAI Assistant
                </p>

                <h3 className="mt-4 text-5xl font-black leading-tight">
                  AI hỗ trợ du lịch
                  <br />
                  thế hệ mới
                </h3>

                <p className="mt-6 leading-8 text-slate-600">
                  AI có thể tư vấn lịch trình, món ăn, ngân sách và hỗ trợ khách du lịch
                  theo thời gian thực.
                </p>
              </div>

              <div className="space-y-4">
                <div className="glass rounded-3xl p-5">
                  <div className="flex items-center gap-3">
                    <Waves className="h-5 w-5 text-sky-500" />
                    <p className="font-semibold">
                      Gợi ý lịch trình theo thời tiết
                    </p>
                  </div>
                </div>

                <div className="glass rounded-3xl p-5">
                  <div className="flex items-center gap-3">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <p className="font-semibold">
                      Đề xuất món ăn và địa điểm nổi bật
                    </p>
                  </div>
                </div>

                <div className="glass rounded-3xl p-5">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-5 w-5 text-emerald-500" />
                    <p className="font-semibold">
                      Đồng bộ dữ liệu trực tiếp từ Admin
                    </p>
                  </div>
                </div>

                <Link
                  href="/ai"
                  className="travel-btn mt-4 block text-center"
                >
                  Mở AI ngay
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/40 bg-white/50 px-6 py-10 text-center backdrop-blur-xl">
        <p className="font-semibold text-slate-700">
          QNTAI-Quảng Ninh Travel AI © 2026
        </p>

        <p className="mt-2 text-sm text-slate-500">
          Nền tảng du lịch thông minh dành cho Hạ Long và Quảng Ninh
        </p>
      </footer>
    </main>
  );
}

function PreviewColumn({
  title,
  items,
  href,
  kind,
}: {
  title: string;
  items: {
    id: string;
    name: string;
    description: string;
    image: string;
    price: string;
    slug: string;
  }[];
  href: string;
  kind: "places" | "foods" | "services";
}) {
  const palette = kindPalette(kind);

  return (
    <div className="glass rounded-[34px] p-6">
      <div className="flex items-center justify-between">
        <h4 className="text-2xl font-black">
          {title}
        </h4>

        <Link
          href={href}
          className="text-sm font-bold text-sky-600"
        >
          Xem tất cả
        </Link>
      </div>

      <div className="mt-6 space-y-5">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`${href}?slug=${item.slug}`}
            className="group flex gap-4 rounded-[28px] bg-white/60 p-3 transition hover:scale-[1.02]"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-24 w-24 rounded-2xl object-cover"
            />

            <div className="flex-1">
              <div
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${palette.soft} ${palette.text}`}
              >
                {item.price}
              </div>

              <h5 className="mt-3 text-lg font-bold">
                {item.name}
              </h5>

              <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                {item.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}