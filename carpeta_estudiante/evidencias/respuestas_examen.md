# Evidencias del examen - Semana 11

## Nombre del estudiante

Doralba Franco

---

## 1. Diagnostico inicial

Al abrir el proyecto por primera vez, la pagina cargaba y mostraba el formulario, los botones, la tabla, los indicadores y la seccion de inventario. Sin embargo, varias funciones tenian fallas intencionales en `js/app.js`.

- La pagina abre correctamente?: Si, la interfaz principal carga correctamente.
- La consola muestra errores?: No siempre al iniciar, pero podia fallar si `localStorage` tenia JSON danado o si los archivos CSV/JSON se abrian sin servidor local.
- Que botones funcionan?: Registrar dato, cargar CSV, cargar JSON, exportar y limpiar estaban conectados a eventos.
- Que botones fallan?: Funcionaban parcialmente, porque cargar CSV importaba tambien el encabezado, JSON no marcaba stock negativo, exportar generaba un reporte incompleto y limpiar dependia de datos guardados correctamente.

---

## 2. Errores encontrados

| Numero | Archivo | Error encontrado | Tipo de error | Como lo corregiste |
|---|---|---|---|---|
| 1 | js/app.js | El formulario solo validaba producto y aceptaba fecha vacia, unidad vacia, responsable vacio, cantidades negativas, texto y duplicados. | Validacion e integridad de datos | Se valido cada campo obligatorio, cantidad numerica, cantidad no negativa y duplicado por fecha + producto. |
| 2 | js/app.js | La clasificacion de registros solo marcaba cantidad 0 como advertencia y no detectaba errores reales. | Logica de integridad | Se agrego clasificacion `error`, `warning` y `ok` para campos incompletos, cantidades invalidas, negativos, duplicados, cero y valores mayores a 1000. |
| 3 | js/app.js | Los calculos de KPI sumaban textos y usaban todos los registros, incluso los invalidos. | Calculo de reporte | Se convirtio cantidad a numero y se calcularon total, promedio, registros validos, alertas y productos diferentes usando solo registros `ok` cuando correspondia. |
| 4 | js/app.js | La conversion CSV incluia el encabezado como registro y no limpiaba espacios ni lineas vacias. | Lectura de archivos | Se ignoro el encabezado, se separaron columnas, se limpiaron espacios y se construyeron objetos completos. |
| 5 | js/app.js | El inventario JSON mostraba todos los elementos como correctos aunque hubiera stock 0 o negativo. | Validacion de inventario | Se marco stock negativo como `error`, stock igual a cero como `warning` y stock positivo como `ok`. |
| 6 | js/app.js | La carga desde `localStorage` podia romper la pagina si el JSON guardado estaba danado. | Manejo de errores | Se agrego `try/catch`, validacion de arreglo y limpieza del dato danado. |
| 7 | js/app.js | El reporte exportado solo incluia registros. | Exportacion de datos | Se agregaron fecha de generacion, registros, inventario, resumen y alertas encontradas. |
| 8 | index.html / css/styles.css | Faltaba mostrar la cantidad de productos diferentes registrada. | Presentacion de indicadores | Se agrego una tarjeta KPI para productos diferentes y se ajusto la grilla para acomodar los indicadores. |

---

## 3. Pruebas de integridad de datos

| Caso | Datos usados | Resultado esperado | Resultado obtenido | Cumple? |
|---|---|---|---|---|
| Campo vacio | Fecha vacia o responsable vacio | Error | El sistema muestra "Todos los campos son obligatorios." y no guarda el registro. | Si |
| Cantidad negativa | `2026-05-10`, Leche, `-5`, litros, Ana | Error | El sistema muestra "La cantidad no puede ser negativa." y no guarda el registro. | Si |
| Cantidad no numerica | `2026-05-10`, Yuca, `abc`, kilos, Marta | Error | El sistema muestra "La cantidad debe ser numerica." y no guarda el registro. | Si |
| Duplicado | Dos registros con `2026-05-10` y Leche | Advertencia/Error | El segundo registro manual se bloquea. Si llega importado, se clasifica como `error`. | Si |
| Registro valido | `2026-05-10`, Leche, `18`, litros, Ana | Registro guardado | El registro se guarda, aparece en la tabla con estado `ok` y actualiza KPIs. | Si |

---

## 4. Pruebas con CSV

Al cargar `data/produccion_base.csv`, el sistema ignora correctamente la fila de encabezados y crea registros con los campos `fecha`, `producto`, `cantidad`, `unidad` y `responsable`. Los registros validos se suman en los indicadores. El registro con cantidad `0` queda como `warning`, el registro con cantidad `-8` queda como `error` y el registro con cantidad `abc` queda como `error`. El total y el promedio se calculan solo con registros `ok`, por lo que no se contaminan con texto, negativos o alertas.

---

## 5. Pruebas con JSON

Al cargar `data/inventario_base.json`, el sistema muestra los elementos del inventario en tarjetas. Los productos con stock positivo se muestran como `ok`; la semilla de maiz con stock `0` se marca como `warning`; y la vacuna bovina con stock `-3` se marca como `error`. Esto permite revisar rapidamente la integridad del inventario importado.

---

## 6. Mejora aplicada

Se agrego una tarjeta de resumen para mostrar cuantos productos diferentes hay entre los registros validos. Tambien se mejoro la exportacion para incluir no solo los registros, sino inventario, resumen, fecha de generacion y alertas de produccion e inventario.

---

## 7. Reflexion final

Manejar archivos y datos simples de forma organizada es importante porque muchas decisiones dependen de informacion clara, completa y confiable. En una finca educativa, un dato mal registrado puede afectar el calculo de produccion, el control de inventario o la interpretacion del trabajo realizado por cada responsable. Por eso no basta con guardar datos; tambien es necesario validarlos antes de usarlos.

Los archivos CSV y JSON son utiles porque permiten intercambiar informacion entre sistemas de manera sencilla, pero si no se revisa su contenido pueden traer errores como campos vacios, cantidades negativas, textos donde deben ir numeros o registros duplicados. La integridad de datos ayuda a detectar esos problemas antes de que se conviertan en reportes incorrectos.

Tambien aprendi que organizar bien las carpetas del proyecto facilita encontrar cada parte: HTML para la estructura, CSS para el diseno, JavaScript para la logica, `data` para archivos de prueba y `evidencias` para documentar el proceso. Documentar las pruebas y soluciones permite demostrar que el sistema fue revisado, corregido y comprobado, no solo modificado al azar.

---

## 8. Evidencias organizadas

### Evidencia 1: pagina y consola

![Pagina AgroData con consola abierta](evidencia_1_pagina_consola.png)

Demuestra que la aplicacion carga correctamente en el navegador y que la consola no muestra errores visibles durante el inicio.

### Evidencia 2: estructura del proyecto

![Estructura del proyecto en VS Code](evidencia_2_estructura_proyecto.png)

Demuestra que el proyecto conserva la organizacion solicitada: carpetas `css`, `data`, `evidencias`, `js`, archivo `index.html` y archivos README.

### Evidencia 3: resumen de integridad

![Resumen de integridad y tabla de registros](evidencia_3_resumen_integridad.png)

Demuestra que los datos importados se clasifican como `ok`, `warning` o `error`, y que los indicadores calculan registros validos, total, promedio, alertas y productos diferentes.

### Evidencia 4: respuestas y diagnostico

![Archivo de respuestas con diagnostico](evidencia_4_respuestas_diagnostico.png)

Demuestra que el documento de evidencias fue diligenciado con el nombre de la estudiante, diagnostico inicial y errores encontrados.

### Evidencia 5: reflexion final

![Reflexion final diligenciada](evidencia_5_reflexion_final.png)

Demuestra que la reflexion final esta completa y responde al tema de archivos, datos simples, integridad y organizacion.
