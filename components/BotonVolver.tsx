// components/BotonVolver.tsx
"use client";

import { useRouter } from "next/navigation";

export default function BotonVolver() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/")} // 👈 Cambiamos back() por push("/")
      className="group flex items-center text-slate-500 hover:text-blue-600 transition-all duration-200"
    >
      <span className="mr-2 transform group-hover:-translate-x-1 transition-transform">
        ←
      </span>
      <span className="text-sm font-semibold tracking-wide uppercase">
        Volver al listado principal
      </span>
    </button>
  );
}
