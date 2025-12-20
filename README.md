Reforma Santa Fe IA: Análisis de Proyectos con NLP
Este proyecto utiliza Inteligencia Artificial (LLMs locales) para procesar, analizar y visualizar los 695 proyectos de reforma presentados para la Constitución de la Provincia de Santa Fe, Argentina. Combina el rigor del análisis jurídico con el poder del procesamiento de lenguaje natural (NLP).

Propósito del Proyecto
Dada la magnitud del volumen documental de la reforma, este sistema automatiza la extracción de datos críticos que de otro modo requerirían meses de lectura humana. El proyecto fue seleccionado para ser presentado en el Congreso MECOM 2025 (Asociación Argentina de Mecánica Computacional).

Stack Tecnológico
Backend & Procesamiento (Python + IA)

Lenguaje: Python 3.10.

IA Local: Ollama ejecutando el modelo LLaMA 3.

Extracción: PyPDF2 para el parseo de documentos.

Lógica de Análisis: Script personalizado que interactúa con la API de Ollama para estructurar datos no organizados en formato JSON.

Frontend (Next.js)
Framework: Next.js 16 (App Router) con TypeScript.

Estilos: Tailwind CSS para una interfaz moderna y responsiva.

Despliegue: Vercel para alta disponibilidad.

Arquitectura y Flujo de Datos

Ingesta: Se escanean 695 archivos PDF desde la carpeta pdfs/.

Procesamiento NLP: Un script de Python extrae el texto y lo envía a un modelo LLaMA 3 local mediante un prompt de ingeniería específico.

Estructuración: El modelo extrae los siguientes campos clave:

titulo: Título oficial del proyecto.

autor: Persona o institución responsable.

proposito: Objetivo central de la reforma.

beneficiarios: Población o sector afectado.

financiamiento: Fuentes de recursos mencionadas.

anomalías_detectadas: Identificación de frases sospechosas o exclusiones.

Visualización: Los resultados se consolidan en un archivo proyectos.json que alimenta el buscador dinámico en el frontend de Next.js.

Instalación y Uso

1. Procesamiento de Documentos (Python)
   Requiere tener instalado Ollama con el modelo llama3.

# Instalar dependencias

pip install PyPDF2 tqdm requests

# Ejecutar el analizador

python procesar_proyectos_ollama.py 2. Frontend (Next.js)

# Instalar dependencias

npm install

# Ejecutar en desarrollo

npm run dev

Sobre el Autor: Diego F. Danelone
Soy un profesional con un perfil único que combina el Derecho y los Sistemas.

Abogado / Procurador (UNL).

Analista Universitario de Sistemas (UTN FRSF).

Asesor Letrado en la Policía de la Provincia de Santa Fe.

Atleta de Alto Rendimiento: Ultramaratonista de montaña y 3 veces finisher de IronMan.
