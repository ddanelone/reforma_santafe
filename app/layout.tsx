// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css"; // Asegurate de tener Tailwind acá

export const metadata: Metadata = {
  title: "Reforma Constitucional - Santa Fe",
  description: "Análisis de proyectos mediante Inteligencia Artificial",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="antialiased selection:bg-blue-100">{children}</body>
    </html>
  );
}
