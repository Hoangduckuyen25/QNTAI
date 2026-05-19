import type { Metadata } from "next";
import "./globals.css";
import { QntaiProvider } from "@/components/QntaiProvider";

export const metadata: Metadata = {
  title: "QNTAI-Quảng Ninh Travel AI",
  description: "Nền tảng du lịch thông minh ứng dụng AI cho Quảng Ninh",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="bg-slate-50 text-slate-900 antialiased">
        <QntaiProvider>{children}</QntaiProvider>
      </body>
    </html>
  );
}