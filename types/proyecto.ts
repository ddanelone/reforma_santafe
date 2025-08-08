// types/proyecto.ts
export interface Proyecto {
  titulo: string;
  autor:
    | string
    | string[]
    | { nombre?: string; dni?: string; telefono?: string; correo?: string }
    | { name?: string; DNI?: number; institution?: string };
  proposito: string | string[];
  beneficiarios: string | string[];
  financiamiento: string | string[];
  anomalías_detectadas?: string[] | string;
  archivo: string;
}
