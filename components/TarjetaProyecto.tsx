// components/TarjetaProyecto.tsx
import Link from "next/link";
import { Proyecto } from "@/types/proyecto";
import { formatData } from "@/lib/utils";

interface Props {
  readonly proyecto: Proyecto;
  readonly index: number;
}

export default function TarjetaProyecto({ proyecto, index }: Props) {
  return (
    <Link href={`/proyecto/${index}`} className="group">
      <div className="h-full bg-white border border-slate-200 p-5 rounded-xl shadow-sm group-hover:shadow-md group-hover:border-blue-300 transition-all duration-300 flex flex-col">
        <div className="flex-grow">
          <h2 className="text-lg font-bold text-slate-800 leading-tight mb-3 group-hover:text-blue-700 transition-colors">
            {proyecto.titulo}
          </h2>

          <div className="space-y-3 text-sm">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">
                Autor
              </span>
              <p className="text-slate-700 font-medium">
                {formatData(proyecto.autor)}
              </p>
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">
                Propósito
              </span>
              <p className="text-slate-600 line-clamp-3 italic">
                {proyecto.proposito}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-1 rounded-md font-bold uppercase">
            PDF: {proyecto.archivo.split(".").pop()}
          </span>
          <span className="text-blue-500 text-sm font-semibold group-hover:translate-x-1 transition-transform">
            Ver detalle →
          </span>
        </div>
      </div>
    </Link>
  );
}