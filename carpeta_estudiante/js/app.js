/*
  AgroData Exam - Semana 11
  Tema: Manejo de archivos y datos simples; integridad y organizacion de informacion.

  INSTRUCCION PARA EL ESTUDIANTE:
  Este archivo contiene fallas intencionales marcadas con TODO-EXAMEN.
  Debes diagnosticar, corregir, probar y documentar los cambios.
*/

let registros = [];
let inventario = [];

const STORAGE_KEY = "agrodata_exam_registros";

const form = document.getElementById("formRegistro");
const mensaje = document.getElementById("mensaje");
const tablaRegistros = document.getElementById("tablaRegistros");
const diagnosticoArchivos = document.getElementById("diagnosticoArchivos");
const inventarioLista = document.getElementById("inventarioLista");

const kpiRegistros = document.getElementById("kpiRegistros");
const kpiTotal = document.getElementById("kpiTotal");
const kpiPromedio = document.getElementById("kpiPromedio");
const kpiAlertas = document.getElementById("kpiAlertas");
const kpiProductos = document.getElementById("kpiProductos");

document.addEventListener("DOMContentLoaded", () => {
  cargarDesdeLocalStorage();
  renderizarTodo();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const registro = obtenerDatosFormulario();
  const validacion = validarRegistro(registro);

  if (!validacion.ok) {
    mostrarMensaje(validacion.mensaje, "error");
    return;
  }

  registros.push(registro);
  guardarEnLocalStorage();
  limpiarFormulario();
  renderizarTodo();
  mostrarMensaje("Registro guardado correctamente.", "ok");
});

document.getElementById("btnCargarCSV").addEventListener("click", cargarCSV);
document.getElementById("btnCargarJSON").addEventListener("click", cargarJSON);
document.getElementById("btnExportar").addEventListener("click", exportarReporte);
document.getElementById("btnLimpiar").addEventListener("click", limpiarDatos);

function obtenerDatosFormulario() {
  return {
    fecha: document.getElementById("fecha").value,
    producto: document.getElementById("producto").value.trim(),
    cantidad: document.getElementById("cantidad").value.trim(),
    unidad: document.getElementById("unidad").value,
    responsable: document.getElementById("responsable").value.trim()
  };
}

function validarRegistro(registro) {
  const fecha = registro.fecha.trim();
  const producto = registro.producto.trim();
  const cantidad = Number(registro.cantidad);
  const unidad = registro.unidad.trim();
  const responsable = registro.responsable.trim();

  if (!fecha || !producto || registro.cantidad === "" || !unidad || !responsable) {
    return { ok: false, mensaje: "Todos los campos son obligatorios." };
  }

  if (!Number.isFinite(cantidad)) {
    return { ok: false, mensaje: "La cantidad debe ser numerica." };
  }

  if (cantidad < 0) {
    return { ok: false, mensaje: "La cantidad no puede ser negativa." };
  }

  const duplicado = registros.some((item) => {
    return item.fecha === fecha && item.producto.trim().toLowerCase() === producto.toLowerCase();
  });

  if (duplicado) {
    return { ok: false, mensaje: "Ya existe un registro para esa fecha y producto." };
  }

  return { ok: true, mensaje: "Registro valido." };
}

function clasificarRegistro(registro) {
  const fecha = String(registro.fecha || "").trim();
  const producto = String(registro.producto || "").trim();
  const cantidadTexto = String(registro.cantidad ?? "").trim();
  const cantidad = Number(cantidadTexto);
  const unidad = String(registro.unidad || "").trim();
  const responsable = String(registro.responsable || "").trim();

  if (!fecha || !producto || !cantidadTexto || !unidad || !responsable) {
    return "error";
  }

  if (!Number.isFinite(cantidad) || cantidad < 0) {
    return "error";
  }

  const duplicados = registros.filter((item) => {
    return String(item.fecha || "").trim() === fecha &&
      String(item.producto || "").trim().toLowerCase() === producto.toLowerCase();
  }).length;

  if (duplicados > 1) {
    return "error";
  }

  if (cantidad === 0 || cantidad > 1000) {
    return "warning";
  }

  return "ok";
}

function renderizarTodo() {
  renderizarTabla();
  renderizarKPIs();
  renderizarInventario();
}

function renderizarTabla() {
  tablaRegistros.innerHTML = "";

  if (registros.length === 0) {
    tablaRegistros.innerHTML = `<tr><td colspan="6">No hay registros cargados.</td></tr>`;
    return;
  }

  registros.forEach((registro) => {
    const estado = clasificarRegistro(registro);
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${registro.fecha}</td>
      <td>${registro.producto}</td>
      <td>${registro.cantidad}</td>
      <td>${registro.unidad}</td>
      <td>${registro.responsable}</td>
      <td><span class="badge ${estado}">${estado}</span></td>
    `;

    tablaRegistros.appendChild(fila);
  });
}

function renderizarKPIs() {
  const registrosValidos = registros.filter((item) => clasificarRegistro(item) === "ok");
  const total = registrosValidos.reduce((acumulado, item) => acumulado + Number(item.cantidad), 0);
  const promedio = registrosValidos.length > 0 ? total / registrosValidos.length : 0;
  const alertas = registros.filter((item) => clasificarRegistro(item) !== "ok").length;
  const productos = new Set(
    registrosValidos.map((item) => item.producto.trim().toLowerCase())
  ).size;

  kpiRegistros.textContent = registrosValidos.length;
  kpiTotal.textContent = total.toFixed(2);
  kpiPromedio.textContent = promedio.toFixed(2);
  kpiAlertas.textContent = alertas;
  kpiProductos.textContent = productos;
}

async function cargarCSV() {
  try {
    const respuesta = await fetch("data/produccion_base.csv");
    const texto = await respuesta.text();

    const nuevosRegistros = convertirCSV(texto);
    registros = registros.concat(nuevosRegistros);

    guardarEnLocalStorage();
    renderizarTodo();
    diagnosticoArchivos.textContent = "CSV cargado. Revisa si los registros importados mantienen integridad.";
    diagnosticoArchivos.className = "message warning";
  } catch (error) {
    diagnosticoArchivos.textContent = "No fue posible cargar el CSV. Revisa la ruta del archivo o usa Live Server.";
    diagnosticoArchivos.className = "message error";
    console.error(error);
  }
}

function convertirCSV(texto) {
  const lineas = texto.split(/\r?\n/).filter((linea) => linea.trim() !== "");

  return lineas.slice(1).map((linea) => {
    const columnas = linea.split(",").map((columna) => columna.trim());
    return {
      fecha: columnas[0] || "",
      producto: columnas[1] || "",
      cantidad: columnas[2] || "",
      unidad: columnas[3] || "",
      responsable: columnas[4] || ""
    };
  });
}

async function cargarJSON() {
  try {
    const respuesta = await fetch("data/inventario_base.json");
    inventario = await respuesta.json();
    renderizarInventario();
    diagnosticoArchivos.textContent = "JSON de inventario cargado. Revisa integridad de stock.";
    diagnosticoArchivos.className = "message warning";
  } catch (error) {
    diagnosticoArchivos.textContent = "No fue posible cargar el JSON. Revisa la ruta o ejecuta con Live Server.";
    diagnosticoArchivos.className = "message error";
    console.error(error);
  }
}

function renderizarInventario() {
  if (inventario.length === 0) {
    inventarioLista.className = "inventory-empty";
    inventarioLista.textContent = "No hay inventario cargado.";
    return;
  }

  inventarioLista.className = "inventory-grid";
  inventarioLista.innerHTML = "";

  inventario.forEach((item) => {
    const stock = Number(item.stock);
    let estado = "ok";

    if (!Number.isFinite(stock) || stock < 0) {
      estado = "error";
    } else if (stock === 0) {
      estado = "warning";
    }

    const card = document.createElement("div");
    card.className = "inventory-item";
    card.innerHTML = `
      <strong>${item.nombre}</strong>
      <span>Codigo: ${item.codigo}</span><br />
      <span>Stock: ${item.stock} ${item.unidad}</span><br />
      <span class="badge ${estado}">${estado}</span>
    `;
    inventarioLista.appendChild(card);
  });
}

function guardarEnLocalStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(registros));
}

function cargarDesdeLocalStorage() {
  try {
    const datos = localStorage.getItem(STORAGE_KEY);
    if (!datos) return;

    const datosParseados = JSON.parse(datos);
    registros = Array.isArray(datosParseados) ? datosParseados : [];
  } catch (error) {
    registros = [];
    localStorage.removeItem(STORAGE_KEY);
    console.error("Los registros guardados estaban danados y fueron eliminados.", error);
  }
}

function limpiarDatos() {
  if (!confirm("Deseas borrar todos los registros locales?")) return;

  registros = [];
  inventario = [];
  localStorage.removeItem(STORAGE_KEY);
  renderizarTodo();
  mostrarMensaje("Datos limpiados correctamente.", "warning");
  diagnosticoArchivos.textContent = "Datos locales eliminados.";
  diagnosticoArchivos.className = "message warning";
}

function exportarReporte() {
  const registrosValidos = registros.filter((item) => clasificarRegistro(item) === "ok");
  const totalProduccion = registrosValidos.reduce((acumulado, item) => acumulado + Number(item.cantidad), 0);
  const alertasProduccion = registros
    .map((registro, indice) => ({
      indice: indice + 1,
      tipo: "produccion",
      estado: clasificarRegistro(registro),
      registro
    }))
    .filter((alerta) => alerta.estado !== "ok");
  const alertasInventario = inventario
    .map((item, indice) => {
      const stock = Number(item.stock);
      let estado = "ok";

      if (!Number.isFinite(stock) || stock < 0) {
        estado = "error";
      } else if (stock === 0) {
        estado = "warning";
      }

      return {
        indice: indice + 1,
        tipo: "inventario",
        estado,
        item
      };
    })
    .filter((alerta) => alerta.estado !== "ok");

  const reporte = {
    fechaGeneracion: new Date().toISOString(),
    registros,
    inventario,
    resumen: {
      registrosValidos: registrosValidos.length,
      totalRegistros: registros.length,
      totalProduccion,
      promedioProduccion: registrosValidos.length > 0 ? totalProduccion / registrosValidos.length : 0,
      productosDiferentes: new Set(registrosValidos.map((item) => item.producto.trim().toLowerCase())).size,
      alertasProduccion: alertasProduccion.length,
      alertasInventario: alertasInventario.length
    },
    alertas: alertasProduccion.concat(alertasInventario)
  };

  const blob = new Blob([JSON.stringify(reporte, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = "reporte_agrodata.json";
  enlace.click();

  URL.revokeObjectURL(url);
}

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = `message ${tipo}`;
}

function limpiarFormulario() {
  form.reset();
}
