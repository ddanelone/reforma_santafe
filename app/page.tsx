//app/page.tsx
"use client";

import proyectos from "@/data/proyectos.json";
import Buscador from "@/components/Buscador";
import { useState } from "react";
import TarjetaProyecto from "@/components/TarjetaProyecto";
import Footer from "@/components/Footer";

export default function Page() {
  const [filtro, setFiltro] = useState("");

  const filtrados = proyectos.filter((p) => {
    const autorStr =
      typeof p.autor === "string"
        ? p.autor
        : Array.isArray(p.autor)
        ? p.autor.join(" ")
        : typeof p.autor === "object" && p.autor !== null
        ? Object.values(p.autor).join(" ")
        : "";

    const beneficiariosStr = Array.isArray(p.beneficiarios)
      ? p.beneficiarios.join(" ")
      : p.beneficiarios || "";

    return (p.titulo + autorStr + p.proposito + beneficiariosStr)
      .toLowerCase()
      .includes(filtro.toLowerCase());
  });

  return (
    <main className="p-4 flex flex-col min-h-screen bg-gray-100">
      {/* Buscador fijo arriba con fondo oscuro */}
      <div className="sticky top-0 z-50 shadow-md pb-2 bg-gray-800 text-white">
        <h1 className="text-2xl font-bold mb-2">
          Proyectos de Reforma Constitucional
        </h1>
        <Buscador onBuscar={setFiltro} darkMode />
      </div>

      {/* Lista scrollable */}
      <div className="grid gap-4 flex-grow mt-4">
        {filtrados.map((proyecto, i) => (
          <TarjetaProyecto key={i} proyecto={proyecto} index={i} />
        ))}
      </div>

      {/* Footer fijo abajo */}
      <div className="sticky bottom-0 z-50">
        <Footer darkMode />
      </div>
    </main>
  );
}
