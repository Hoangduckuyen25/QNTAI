import Link from "next/link";
import { ArrowLeft, ShoppingBag, Sparkles, Star } from "lucide-react";

const gifts = [
  { name: "Combo chả mực", price: "250.000đ", desc: "Món quà kinh điển của Quảng Ninh." },
  { name: "Sá sùng khô", price: "500.000đ", desc: "Đặc sản cao cấp, hợp làm quà biếu." },
  { name: "Nem chua Quảng Yên", price: "60.000đ", desc: "Quà mang về dễ ăn, dễ mua." },
  { name: "Set quà du lịch QNTAI", price: "120.000đ", desc: "Combo lưu niệm mang phong cách biển Hạ Long." },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-sky-50 to-emerald-50 text-slate-900">
      <section className="mx-auto max-w-7xl px-6 py-8 md:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Về trang chủ
        </Link>

        <div className="mt-10 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-sky-700 shadow-sm ring-1 ring-sky-100">
            <Sparkles className="h-4 w-4" />
            Lưu niệm & quà tặng
          </div>
          <h1 className="text-5xl font-bold md:text-7xl">Quà mang về từ Quảng Ninh</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Một góc nhỏ dành cho quà lưu niệm và đặc sản. Phần này giữ đơn giản để không làm rối hệ thống chính.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 md:px-12">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {gifts.map((gift) => (
            <div
              key={gift.name}
              className="rounded-[30px] border border-white bg-white p-6 shadow-xl shadow-slate-100"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-2xl font-bold">{gift.name}</h3>
              <p className="mt-3 leading-7 text-slate-600">{gift.desc}</p>
              <div className="mt-5 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
                <Star className="h-4 w-4 fill-emerald-500 text-emerald-500" />
                {gift.price}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}