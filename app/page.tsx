//app/page.tsx
"use client";

import { useState, useMemo } from "react";
import proyectos from "@/data/proyectos.json";
import Buscador from "@/components/Buscador";
import TarjetaProyecto from "@/components/TarjetaProyecto";
import Footer from "@/components/Footer";
import { formatData } from "@/lib/utils";

export default function Page() {
  const [filtro, setFiltro] = useState("");

  const filtrados = useMemo(() => {
    return proyectos.filter((p) => {
      const contenido = `${p.titulo} ${formatData(p.autor)} ${
        p.proposito
      }`.toLowerCase();
      return contenido.includes(filtro.toLowerCase());
    });
  }, [filtro]);

  return (
    <main className="flex flex-col min-h-screen bg-slate-50">
      {/* Header institucional */}
      <header className="sticky top-0 z-50 bg-slate-900 text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-blue-400 mb-4">
            Reforma Constitucional{" "}
            <span className="text-white font-light">Santa Fe</span>
          </h1>
          <Buscador onBuscar={setFiltro} darkMode />
        </div>
      </header>

      <section className="flex-grow max-w-7xl mx-auto px-4 py-10 w-full">
        <div className="mb-6 flex items-center justify-between text-slate-500 text-sm">
          <p>
            Mostrando <strong>{filtrados.length}</strong> proyectos analizados
          </p>
        </div>

        {/* Grilla: 1 columna en móvil, 2 en tablet, 3 en desktop */}
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {filtrados.map((proyecto, i) => (
            <TarjetaProyecto key={i} proyecto={proyecto} index={i} />
          ))}
        </div>
      </section>

      <Footer darkMode />
    </main>
  );
}
