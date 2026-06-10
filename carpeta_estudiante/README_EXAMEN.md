# AgroData Exam - Semana 11

## Manejo de archivos y datos simples

Este proyecto corresponde al examen practico de la Semana 11. El objetivo es trabajar con archivos CSV y JSON, validar informacion, proteger la integridad de los datos y documentar las pruebas realizadas.

## Contexto

La finca educativa **La Esperanza** necesita una pagina web sencilla para registrar produccion rural y revisar la integridad de la informacion. La aplicacion permite registrar datos manualmente, importar produccion desde un archivo CSV, revisar inventario desde un archivo JSON y exportar un reporte final.

## Objetivos del examen

1. Organizar archivos y carpetas de un proyecto web.
2. Leer datos simples desde archivos `.csv` y `.json`.
3. Validar datos antes de registrarlos.
4. Proteger la integridad de la informacion.
5. Detectar campos incompletos, cantidades negativas, cantidades no numericas, duplicados e inconsistencias.
6. Generar reportes simples a partir de los registros.
7. Documentar pruebas, errores encontrados, soluciones y evidencias en Markdown.

## Estructura

```text
carpeta_estudiante/
|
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

## Como ejecutar

1. Abrir esta carpeta en VS Code.
2. Abrir `index.html`.
3. Ejecutar con Live Server para permitir la carga de archivos CSV y JSON.
4. Abrir la consola del navegador con `F12`, `Ctrl + Shift + I` o `Ctrl + Shift + J`.
5. Probar el formulario, los botones de carga y el boton de exportacion.

## Funcionalidades corregidas

### Registro manual

El formulario valida:

- fecha obligatoria;
- producto obligatorio;
- cantidad obligatoria;
- cantidad numerica;
- cantidad no negativa;
- unidad obligatoria;
- responsable obligatorio;
- duplicados con la misma fecha y producto.

### Clasificacion de registros

Los registros se clasifican asi:

- `ok`: registro completo y coherente;
- `warning`: cantidad igual a `0` o mayor a `1000`;
- `error`: campos incompletos, cantidad no numerica, cantidad negativa o duplicado.

### Calculos del resumen

El sistema calcula:

- cantidad de registros validos;
- total de produccion;
- promedio de produccion;
- cantidad de alertas;
- productos diferentes registrados.

### Carga de CSV

El archivo `data/produccion_base.csv` se procesa ignorando el encabezado, limpiando espacios y creando objetos con:

```csv
fecha,producto,cantidad,unidad,responsable
2026-05-01,Leche,18,litros,Ana
```

### Carga de JSON

El archivo `data/inventario_base.json` se revisa para clasificar el inventario:

- stock positivo: `ok`;
- stock igual a `0`: `warning`;
- stock negativo: `error`.

### Exportacion de reporte

El boton de exportar genera un archivo `.json` con:

- fecha de generacion;
- registros de produccion;
- inventario;
- resumen;
- alertas encontradas.

## Evidencias

Las evidencias de la actividad se encuentran en:

```text
evidencias/respuestas_examen.md
```

Ese archivo incluye:

- nombre de la estudiante;
- diagnostico inicial;
- errores encontrados;
- pruebas de integridad;
- pruebas con CSV;
- pruebas con JSON;
- mejora aplicada;
- reflexion final;
- capturas organizadas.

## Criterios de evaluacion

| Criterio | Puntaje |
|---|---:|
| Organizacion de archivos y uso de VS Code | 10 |
| Diagnostico inicial y uso de consola | 10 |
| Validaciones de integridad de datos | 25 |
| Lectura/procesamiento de CSV y JSON | 20 |
| Calculos y reportes correctos | 15 |
| Documentacion en Markdown | 15 |
| Presentacion visual y claridad del sistema | 5 |
| **Total** | **100** |
