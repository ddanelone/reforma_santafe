import os
import json
import csv
import requests
import PyPDF2
from tqdm import tqdm

INPUT_FOLDER = "pdfs/"
OUTPUT_JSON = "resultados_proyectos.json"
OUTPUT_CSV = "resultados_proyectos.csv"
ERROR_LOG = "errores.log"
OLLAMA_URL = "http://localhost:11434/api/generate"

# Cargar resultados previos si existen
def cargar_resultados():
    if os.path.exists(OUTPUT_JSON):
        with open(OUTPUT_JSON, "r", encoding="utf-8") as f:
            return json.load(f)
    return []

# Extraer texto desde PDF
def extraer_texto_pdf(path_pdf):
    with open(path_pdf, "rb") as f:
        reader = PyPDF2.PdfReader(f)
        texto = "\n".join(page.extract_text() or "" for page in reader.pages)
    return texto.strip()

# Llamar a Ollama con el modelo LLaMA3 local
def analizar_proyecto_ollama(texto):
    prompt = f"""
Analizá el siguiente texto que pertenece a un proyecto de reforma constitucional en Santa Fe (Argentina). 
Devuelveme SOLO un JSON con los siguientes campos:
- "titulo": título del proyecto
- "autor": quién lo presentó (persona o institución)
- "proposito": objetivo del proyecto
- "beneficiarios": a quién beneficia o está dirigido
- "financiamiento": si menciona fuentes de financiación (si no, dejalo vacío)
- "anomalías_detectadas": frases sospechosas como "no agregar", "no mencionar", "excluir", etc.

Texto del proyecto:
\"\"\"{texto[:10000]}\"\"\"    
"""

    try:
        response = requests.post(OLLAMA_URL, json={
            "model": "llama3",
            "prompt": prompt,
            "stream": False
        })

        data = response.json()
        content = data.get("response", "").strip()

        # Mostrar salida completa para debug
        print("\n📤 Respuesta completa del modelo:\n")
        print(content)
        print("\n🔍 Intentando parsear como JSON...")

        # Extraer JSON "desde la primera llave"
        start = content.find("{")
        end = content.rfind("}")
        if start != -1 and end != -1:
            json_text = content[start:end + 1]
            return json.loads(json_text)
        else:
            print("⚠️ No se encontró JSON en la respuesta.")
            return None

    except Exception as e:
        print(f"⚠️ Error al analizar proyecto: {e}")
        return None

def guardar_csv(resultados):
    campos = ["archivo", "titulo", "autor", "proposito", "beneficiarios", "financiamiento", "anomalías_detectadas"]
    with open(OUTPUT_CSV, "w", newline="", encoding="utf-8") as csvfile:
        writer = csv.DictWriter(csvfile, fieldnames=campos)
        writer.writeheader()

        for row in resultados:
            row["anomalías_detectadas"] = ", ".join(row.get("anomalías_detectadas", []))
            writer.writerow({campo: row.get(campo, "") for campo in campos})

def main():
    resultados = cargar_resultados()
    procesados = {r["archivo"] for r in resultados}
    archivos = [f for f in os.listdir(INPUT_FOLDER) if f.endswith(".pdf")]

    con_errores = []

    for i, archivo in enumerate(tqdm(archivos, desc="Procesando proyectos")):
        if archivo in procesados:
            continue

        path_pdf = os.path.join(INPUT_FOLDER, archivo)
        texto = extraer_texto_pdf(path_pdf)
        analisis = analizar_proyecto_ollama(texto)

        if analisis:
            analisis["archivo"] = archivo
            resultados.append(analisis)
        else:
            con_errores.append(archivo)

        # Guardar parciales cada 5 archivos
        if i % 5 == 0:
            with open(OUTPUT_JSON, "w", encoding="utf-8") as f:
                json.dump(resultados, f, ensure_ascii=False, indent=2)

    # Guardar finales
    with open(OUTPUT_JSON, "w", encoding="utf-8") as f:
        json.dump(resultados, f, ensure_ascii=False, indent=2)

    guardar_csv(resultados)

    # Guardar errores
    if con_errores:
        with open(ERROR_LOG, "w", encoding="utf-8") as f:
            for err in con_errores:
                f.write(err + "\n")

    print(f"\n✅ Todo listo. Procesados: {len(resultados)} proyectos.")
    if con_errores:
        print(f"⚠️ {len(con_errores)} proyectos con errores. Revisá {ERROR_LOG}.")

if __name__ == "__main__":
    main()
