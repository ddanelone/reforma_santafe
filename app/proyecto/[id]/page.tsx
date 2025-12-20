// app/proyecto/[id]/page.tsx
import proyectos from "@/data/proyectos.json";
import { formatData } from "@/lib/utils";
import BotonVolver from "@/components/BotonVolver";
import Footer from "@/components/Footer";
import Link from "next/link";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProyectoPage({ params }: Props) {
  const { id } = await params;
  const index = parseInt(id, 10);
  const proyecto = proyectos[index];

  if (!proyecto)
    return <div className="p-20 text-center">Proyecto no encontrado.</div>;

  const anterior = index > 0 ? index - 1 : null;
  const siguiente = index < proyectos.length - 1 ? index + 1 : null;

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col">
      <div className="max-w-4xl mx-auto w-full p-6 pt-12 flex-grow">
        <BotonVolver />

        <article className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Header del documento */}
          <div className="bg-slate-800 p-8 text-white">
            <span className="text-blue-400 text-xs font-bold uppercase tracking-widest">
              Expediente: {proyecto.archivo}
            </span>
            <h1 className="text-3xl font-bold mt-2 leading-tight">
              {proyecto.titulo}
            </h1>
          </div>

          <div className="p-8 space-y-10">
            <section>
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                Autoría
              </h3>
              <p className="text-xl text-slate-800 font-medium">
                {formatData(proyecto.autor)}
              </p>
            </section>

            <section>
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                Propósito de la Reforma
              </h3>
              <p className="text-lg text-slate-700 leading-relaxed italic border-l-4 border-blue-500 pl-4 bg-slate-50 py-4 rounded-r-lg">
                &quot;{formatData(proyecto.proposito)}&quot;
              </p>
            </section>

            <div className="grid md:grid-cols-2 gap-8 pt-6 border-t border-slate-100">
              <div>
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">
                  Beneficiarios
                </h3>
                <p className="text-slate-700">
                  {formatData(proyecto.beneficiarios)}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">
                  Financiamiento
                </h3>
                <p className="text-slate-700">
                  {formatData(proyecto.financiamiento)}
                </p>
              </div>
            </div>
          </div>

          {/* Navegación inferior */}
          <nav className="bg-slate-50 border-t p-6 flex justify-between items-center">
            {anterior !== null ? (
              <Link
                href={`/proyecto/${anterior}`}
                className="text-blue-600 font-semibold hover:text-blue-800 transition-colors"
              >
                ← Anterior
              </Link>
            ) : (
              <span />
            )}

            <span className="text-slate-400 text-xs font-mono">
              Proyecto {index + 1} de {proyectos.length}
            </span>

            {siguiente !== null ? (
              <Link
                href={`/proyecto/${siguiente}`}
                className="text-blue-600 font-semibold hover:text-blue-800 transition-colors"
              >
                Siguiente →
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </article>
      </div>
      <Footer />
    </main>
  );
}
