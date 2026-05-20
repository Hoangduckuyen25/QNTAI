"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    if (
      username === "admin" &&
      password === "123456"
    ) {
      localStorage.setItem("qntai-admin", "true");

      router.push("/admin");
    } else {
      alert("Sai tài khoản hoặc mật khẩu");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md rounded-[32px] bg-white p-8 shadow-2xl"
      >
        <h1 className="mb-6 text-4xl font-black">
          QNTAI ADMIN
        </h1>

        <input
          type="text"
          placeholder="Tên đăng nhập"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="mb-4 w-full rounded-2xl border p-4"
        />

        <input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-6 w-full rounded-2xl border p-4"
        />

        <button className="w-full rounded-2xl bg-sky-500 py-4 font-bold text-white">
          Đăng nhập Admin
        </button>
      </form>
    </main>
  );
}