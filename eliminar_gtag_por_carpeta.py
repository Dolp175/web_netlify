import os
import re

# Cambia esto por el nombre de la carpeta que quieras limpiar (ej. "legal", "servicios", etc.)
carpeta_objetivo = "zonas"

# Rutas absolutas opcionales si lo necesitas: carpeta_objetivo = "/Users/jordi/tu_proyecto/legal"

# Patrones a eliminar (cada uno es un bloque completo que siempre tiene la misma forma)
bloques_a_eliminar = [
    (r"<!-- Google Tag Manager -->.*?<!-- End Google Tag Manager -->", re.DOTALL),
    (r"<!-- Google tag \(gtag\.js\) -->.*?<script>.*?gtag\('config', 'G-G2SV4VB9PJ'\);\s*</script>", re.DOTALL),
    (r"<!-- Google Tag Manager \(noscript\) -->.*?<!-- End Google Tag Manager \(noscript\) -->", re.DOTALL),
]

# Recorremos todos los archivos HTML de la carpeta
for nombre_archivo in os.listdir(carpeta_objetivo):
    if nombre_archivo.endswith(".html"):
        ruta = os.path.join(carpeta_objetivo, nombre_archivo)

        with open(ruta, "r", encoding="utf-8") as f:
            contenido = f.read()

        contenido_modificado = contenido
        for patron, flags in bloques_a_eliminar:
            contenido_modificado = re.sub(patron, "", contenido_modificado, flags=flags)

        if contenido_modificado != contenido:
            with open(ruta, "w", encoding="utf-8") as f:
                f.write(contenido_modificado)
            print(f"✅ Limpiado: {nombre_archivo}")
        else:
            print(f"➖ Sin cambios: {nombre_archivo}")
