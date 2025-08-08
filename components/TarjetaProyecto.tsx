// components/TarjetaProyecto.tsx
import Link from "next/link";
import { Proyecto } from "@/types/proyecto";

interface Props {
  readonly proyecto: Proyecto;
  readonly index: number;
}

export default function TarjetaProyecto({ proyecto, index }: Props) {
  return (
    <Link href={`/proyecto/${index}`}>
      <div className="bg-white border border-gray-300 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
        <h2 className="text-lg font-bold text-gray-900 mb-2">
          {proyecto.titulo}
        </h2>

        <p className="text-sm text-gray-700 mb-1">
          <strong>Autor:</strong>{" "}
          {(() => {
            if (typeof proyecto.autor === "string") {
              return proyecto.autor;
            }
            if (Array.isArray(proyecto.autor)) {
              return proyecto.autor.join(", ");
            }
            if (typeof proyecto.autor === "object" && proyecto.autor !== null) {
              if ("nombre" in proyecto.autor && proyecto.autor.nombre) {
                return proyecto.autor.nombre;
              }
              if ("name" in proyecto.autor && proyecto.autor.name) {
                return proyecto.autor.name;
              }
            }
            return "No especificado";
          })()}
        </p>

        <p className="text-gray-800 mb-1">
          <strong>Propósito:</strong> {proyecto.proposito}
        </p>

        <p className="text-gray-800 mb-1">
          <strong>Beneficiarios:</strong> {proyecto.beneficiarios}
        </p>

        <p className="text-gray-800 mb-1">
          <strong>Financiamiento:</strong>{" "}
          {Array.isArray(proyecto.financiamiento)
            ? proyecto.financiamiento.join(", ")
            : proyecto.financiamiento || "No especificado"}
        </p>

        <p className="text-gray-600 italic text-xs mt-2">
          📄 {proyecto.archivo}
        </p>
      </div>
    </Link>
  );
}
