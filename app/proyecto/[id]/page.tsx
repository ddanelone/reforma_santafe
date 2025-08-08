// app/proyecto/[id]/page.tsx
import proyectos from "@/data/proyectos.json";
import Link from "next/link";

export default function ProyectoPage({ params }: { params: { id: string } }) {
  const id = parseInt(params.id);
  const proyecto = proyectos[id];

  if (!proyecto) {
    return <div className="p-6">Proyecto no encontrado.</div>;
  }

  const anterior = id > 0 ? id - 1 : null;
  const siguiente = id < proyectos.length - 1 ? id + 1 : null;

  const autor =
    typeof proyecto.autor === "string"
      ? proyecto.autor
      : Array.isArray(proyecto.autor)
      ? proyecto.autor.join(", ")
      : typeof proyecto.autor === "object" && proyecto.autor !== null
      ? Object.values(proyecto.autor).join(", ")
      : "No especificado";

  const proposito = Array.isArray(proyecto.proposito)
    ? proyecto.proposito.join(", ")
    : proyecto.proposito;

  const beneficiarios = Array.isArray(proyecto.beneficiarios)
    ? proyecto.beneficiarios.join(", ")
    : proyecto.beneficiarios;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">{proyecto.titulo}</h1>
      <p className="text-gray-600 mb-4">Autor: {autor}</p>
      <p>
        <strong>Propósito:</strong> {proposito}
      </p>
      <p>
        <strong>Beneficiarios:</strong> {beneficiarios}
      </p>
      <p>
        <strong>Financiamiento:</strong>{" "}
        {proyecto.financiamiento || "No especificado"}
      </p>
      <p className="text-xs text-gray-400 mt-4 break-words">
        <strong>Archivo:</strong> {proyecto.archivo}
      </p>

      <div className="flex justify-between mt-8">
        {anterior !== null ? (
          <Link
            href={`/proyecto/${anterior}`}
            className="text-blue-600 hover:underline"
          >
            ← Proyecto anterior
          </Link>
        ) : (
          <span />
        )}

        {siguiente !== null ? (
          <Link
            href={`/proyecto/${siguiente}`}
            className="text-blue-600 hover:underline"
          >
            Proyecto siguiente →
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
