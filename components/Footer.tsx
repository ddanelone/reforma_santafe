// components/Footer.tsx
export default function Footer({ darkMode = false }: { darkMode?: boolean }) {
  return (
    <footer
      className={`w-full border-t pt-4 pb-6 text-center text-sm ${
        darkMode
          ? "bg-gray-800 text-gray-200 border-gray-700"
          : "bg-white text-gray-600 border-gray-200"
      }`}
    >
      © 2025 Diego F. Danelone - Abogado - Analista Universitario de Sistemas
    </footer>
  );
}
