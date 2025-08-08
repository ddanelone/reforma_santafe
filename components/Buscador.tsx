// components/Buscador.tsx
"use client";
import { useState } from "react";

export default function Buscador({
  onBuscar,
  darkMode = false,
}: {
  onBuscar: (texto: string) => void;
  darkMode?: boolean;
}) {
  const [texto, setTexto] = useState("");

  return (
    <div className="my-2">
      <input
        type="text"
        placeholder="Buscar por título, autor, propósito..."
        value={texto}
        onChange={(e) => {
          setTexto(e.target.value);
          onBuscar(e.target.value);
        }}
        className={`px-4 py-2 w-full rounded border focus:outline-none focus:ring-2 focus:ring-blue-400 ${
          darkMode
            ? "bg-gray-700 text-white border-gray-600 placeholder-gray-400"
            : "bg-white text-black border-gray-300"
        }`}
      />
    </div>
  );
}
