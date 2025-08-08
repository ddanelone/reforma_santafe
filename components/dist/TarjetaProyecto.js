"use strict";
exports.__esModule = true;
// components/TarjetaProyecto.tsx
var link_1 = require("next/link");
function TarjetaProyecto(_a) {
    var proyecto = _a.proyecto, index = _a.index;
    return (React.createElement(link_1["default"], { href: "/proyecto/" + index },
        React.createElement("div", { className: "bg-white border border-gray-300 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200" },
            React.createElement("h2", { className: "text-lg font-bold text-gray-900 mb-2" }, proyecto.titulo),
            React.createElement("p", { className: "text-sm text-gray-700 mb-1" },
                React.createElement("strong", null, "Autor:"),
                " ",
                (function () {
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
                })()),
            React.createElement("p", { className: "text-gray-800 mb-1" },
                React.createElement("strong", null, "Prop\u00F3sito:"),
                " ",
                proyecto.proposito),
            React.createElement("p", { className: "text-gray-800 mb-1" },
                React.createElement("strong", null, "Beneficiarios:"),
                " ",
                proyecto.beneficiarios),
            React.createElement("p", { className: "text-gray-800 mb-1" },
                React.createElement("strong", null, "Financiamiento:"),
                " ",
                Array.isArray(proyecto.financiamiento)
                    ? proyecto.financiamiento.join(", ")
                    : proyecto.financiamiento || "No especificado"),
            React.createElement("p", { className: "text-gray-600 italic text-xs mt-2" },
                "\uD83D\uDCC4 ",
                proyecto.archivo))));
}
exports["default"] = TarjetaProyecto;
