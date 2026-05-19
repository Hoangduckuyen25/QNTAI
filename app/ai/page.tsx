"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bot,
  ImagePlus,
  MapPin,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { useQntaiStore } from "@/components/QntaiProvider";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Page() {
  const { data, ready } = useQntaiStore();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Xin chào, mình là QNTAI Assistant. Bạn có thể hỏi về địa điểm, ẩm thực, dịch vụ, ngân sách hoặc gửi ảnh để mình nhận dạng ở chế độ đơn giản.",
    },
  ]);
  const [text, setText] = useState("");
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const quickPrompts = useMemo(
    () => [
      `Gợi ý lịch trình 1 ngày với ${data.places[0]?.name ?? "Hạ Long"}`,
      `Món ngon nổi bật hiện có là gì?`,
      `Dịch vụ nào hợp cho gia đình?`,
      `Tôi có 1 triệu nên đi đâu?`,
      `Đây là địa điểm gì?`,
    ],
    [data]
  );

  const send = async (preset?: string) => {
    const message = (preset ?? text).trim();
    if (!message && !imageBase64) return;

    setMessages((prev) => [...prev, { role: "user", content: message || "Hãy nhận dạng ảnh này." }]);
    setLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: message || "Hãy nhận dạng ảnh này và tư vấn cho tôi.",
          imageBase64,
          catalogSnapshot: data,
        }),
      });

      const payload = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: payload.answer || "Mình chưa nhận được phản hồi phù hợp." },
      ]);

      setText("");
      setImageBase64(null);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "AI hiện đang bận, vui lòng thử lại." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const onPickImage = async (file?: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImageBase64(String(reader.result));
    reader.readAsDataURL(file);
  };

  if (!ready) {
    return (
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 text-slate-500">
          Đang tải AI...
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
            AI trung tâm của QNTAI
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-sky-700 shadow-sm ring-1 ring-sky-100">
              <Bot className="h-4 w-4" />
              QNTAI Assistant
            </div>

            <h1 className="text-5xl font-bold leading-tight md:text-7xl">
              Trợ lý du lịch
              <br />
              thông minh
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              AI sẽ ưu tiên dữ liệu từ admin để trả lời về địa điểm, ẩm thực và dịch vụ.
              Nếu bạn gửi ảnh thì hệ thống sẽ phản hồi theo chế độ đơn giản để chạy ổn định.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
                <p className="text-sm text-slate-500">Địa điểm</p>
                <p className="mt-2 text-2xl font-bold">{data.places.length}</p>
              </div>
              <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
                <p className="text-sm text-slate-500">Ẩm thực</p>
                <p className="mt-2 text-2xl font-bold">{data.foods.length}</p>
              </div>
              <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
                <p className="text-sm text-slate-500">Dịch vụ</p>
                <p className="mt-2 text-2xl font-bold">{data.services.length}</p>
              </div>
            </div>

            <div className="mt-8 rounded-[34px] border border-white bg-white p-4 shadow-2xl shadow-sky-100">
              <div className="max-h-[520px] space-y-4 overflow-y-auto rounded-[26px] bg-slate-50 p-4">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[82%] rounded-3xl px-4 py-3 text-sm leading-7 ${
                        msg.role === "user"
                          ? "rounded-tr-sm bg-sky-500 text-white"
                          : "rounded-tl-sm bg-white text-slate-800 shadow-sm ring-1 ring-slate-100"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}

                {loading ? <div className="text-sm text-slate-500">QNTAI đang suy nghĩ...</div> : null}
              </div>

              {imageBase64 ? (
                <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
                  <span className="text-sm text-slate-600">Đã chọn ảnh để nhận dạng</span>
                  <button
                    onClick={() => setImageBase64(null)}
                    className="rounded-full bg-slate-100 p-2 text-slate-500"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : null}

              <div className="mt-4 flex flex-col gap-3 md:flex-row">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 font-medium text-slate-700 shadow-sm">
                  <ImagePlus className="h-4 w-4" />
                  Tải ảnh lên
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => onPickImage(e.target.files?.[0])}
                  />
                </label>

                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Hỏi AI về chuyến đi..."
                  className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none placeholder:text-slate-400"
                />

                <button
                  onClick={() => send()}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-500 px-5 py-3 font-semibold text-white shadow-lg shadow-sky-200"
                >
                  <Send className="h-4 w-4" />
                  Gửi
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[36px] border border-white bg-white p-6 shadow-xl shadow-sky-100">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500 text-white">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Gợi ý nhanh</p>
                  <h3 className="text-2xl font-bold">Câu hỏi mẫu</h3>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => send(prompt)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-slate-100"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[36px] border border-white bg-white p-6 shadow-xl shadow-emerald-100">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Dữ liệu từ admin</p>
                  <h3 className="text-2xl font-bold">Đang có trên website</h3>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm text-slate-600">
                <div className="rounded-2xl bg-slate-50 p-4">
                  Địa điểm: {data.places.slice(0, 3).map((i) => i.name).join(", ")}
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  Ẩm thực: {data.foods.slice(0, 3).map((i) => i.name).join(", ")}
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  Dịch vụ: {data.services.slice(0, 3).map((i) => i.name).join(", ")}
                </div>
              </div>
            </div>

            <div className="rounded-[36px] bg-gradient-to-r from-sky-500 via-emerald-500 to-amber-400 p-[1px]">
              <div className="rounded-[35px] bg-white p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
                  Dữ liệu admin
                </p>
                <h3 className="mt-2 text-2xl font-bold">
                  AI đọc đúng dữ liệu do admin thêm
                </h3>
                <p className="mt-4 leading-7 text-slate-600">
                  Bạn có thể chỉnh sửa địa điểm, ẩm thực và dịch vụ trong trang quản trị.
                  AI sẽ ưu tiên những dữ liệu đó để tư vấn cho người dùng.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}