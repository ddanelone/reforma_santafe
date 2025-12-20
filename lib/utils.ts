// lib/utils.ts
type CampoObjeto = { [key: string]: unknown };
type CampoProcesable = string | string[] | CampoObjeto | null | undefined;

export function formatData(campo: CampoProcesable): string {
  if (campo === null || campo === undefined) return "No especificado";
  if (typeof campo === "string") return campo;

  if (Array.isArray(campo)) {
    return (
      campo
        .filter(
          (item): item is string => typeof item === "string" && item.length > 0
        )
        .join(", ") || "No especificado"
    );
  }

  if (typeof campo === "object") {
    const obj = campo as CampoObjeto;
    // Buscamos variantes comunes de nombres
    if (typeof obj.nombre === "string") return obj.nombre;
    if (typeof obj.name === "string") return obj.name;

    return (
      Object.values(obj)
        .filter(
          (v): v is string | number =>
            typeof v === "string" || typeof v === "number"
        )
        .map(String)
        .join(" ") || "No especificado"
    );
  }

  return "No especificado";
}
