// app/proyecto/[id]/page.tsx
import proyectos from "@/data/proyectos.json";
import Link from "next/link";

export default async function ProyectoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // 👈 ahora esperamos la promesa
  const index = parseInt(id, 10);
  const proyecto = proyectos[index];

  if (!proyecto) {
    return <div className="p-6">Proyecto no encontrado.</div>;
  }

  const anterior = index > 0 ? index - 1 : null;
  const siguiente = index < proyectos.length - 1 ? index + 1 : null;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">{proyecto.titulo}</h1>
      <p className="text-gray-600 mb-4">
        Autor:{" "}
        {typeof proyecto.autor === "string"
          ? proyecto.autor
          : Array.isArray(proyecto.autor)
          ? proyecto.autor.join(", ")
          : proyecto.autor?.nombre || proyecto.autor?.name || "No especificado"}
      </p>
      <p>
        <strong>Propósito:</strong>{" "}
        {Array.isArray(proyecto.proposito)
          ? proyecto.proposito.join(", ")
          : proyecto.proposito}
      </p>
      <p>
        <strong>Beneficiarios:</strong>{" "}
        {Array.isArray(proyecto.beneficiarios)
          ? proyecto.beneficiarios.join(", ")
          : proyecto.beneficiarios}
      </p>
      <p>
        <strong>Financiamiento:</strong>{" "}
        {Array.isArray(proyecto.financiamiento)
          ? proyecto.financiamiento.join(", ")
          : proyecto.financiamiento || "No especificado"}
      </p>
      <p>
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
