# Semana 11 - Examen practico

## Tema

Manejo de archivos y datos simples; integridad y organizacion de informacion.

## Descripcion

Este proyecto contiene una aplicacion web sencilla llamada **AgroData Exam**, creada para registrar datos de produccion rural, cargar informacion desde archivos CSV y JSON, validar la integridad de los datos y generar reportes basicos.

La actividad se desarrolla sobre la finca educativa **La Esperanza** y permite demostrar el manejo de archivos, organizacion de carpetas, validacion de datos y documentacion de evidencias.

## Estructura del proyecto

```text
semana11-examen-manejo-archivos-datos-v1/
|
|-- README_GENERAL.md
|-- .gitignore
`-- carpeta_estudiante/
    |-- README_EXAMEN.md
    |-- index.html
    |-- css/
    |   `-- styles.css
    |-- js/
    |   `-- app.js
    |-- data/
    |   |-- produccion_base.csv
    |   `-- inventario_base.json
    `-- evidencias/
        |-- respuestas_examen.md
        |-- evidencia_1_pagina_consola.png
        |-- evidencia_2_estructura_proyecto.png
        |-- evidencia_3_resumen_integridad.png
        |-- evidencia_4_respuestas_diagnostico.png
        `-- evidencia_5_reflexion_final.png
```

## Archivos principales

- `carpeta_estudiante/index.html`: pagina principal de la aplicacion.
- `carpeta_estudiante/css/styles.css`: estilos visuales.
- `carpeta_estudiante/js/app.js`: logica de validacion, carga de archivos, calculos y exportacion.
- `carpeta_estudiante/data/produccion_base.csv`: datos de produccion para importar.
- `carpeta_estudiante/data/inventario_base.json`: datos de inventario para revisar.
- `carpeta_estudiante/evidencias/respuestas_examen.md`: documento con diagnostico, pruebas, soluciones y evidencias.

## Ejecucion

1. Abrir la carpeta `carpeta_estudiante` en VS Code.
2. Abrir `index.html`.
3. Ejecutar con Live Server o abrir el archivo en el navegador.
4. Probar el formulario, los botones de carga CSV/JSON y la exportacion del reporte.
5. Revisar las evidencias en `evidencias/respuestas_examen.md`.

## Estado de la actividad

La actividad quedo resuelta con:

- validaciones de campos obligatorios;
- control de cantidades negativas y no numericas;
- deteccion de registros duplicados;
- clasificacion de datos en `ok`, `warning` y `error`;
- carga correcta de archivos CSV y JSON;
- calculo de registros validos, total, promedio, alertas y productos diferentes;
- exportacion de reporte JSON;
- documentacion completa de evidencias.
