document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("formProducto");
  const nombreInput = document.getElementById("nombre");
  const precioInput = document.getElementById("precio");
  const tbody = document.querySelector("#tablaProductos tbody");

  const modal = document.getElementById("modalConfirm");
  const btnConfirm = document.getElementById("confirmDelete");
  const btnCancel = document.getElementById("cancelDelete");

  let filaAEliminar = null;

  const productos = JSON.parse(localStorage.getItem("productos")) || [];

  productos.forEach(renderFila);

  form.addEventListener("submit", manejarSubmit);
  tbody.addEventListener("click", prepararEliminacion);
  btnConfirm.addEventListener("click", confirmarEliminacion);
  btnCancel.addEventListener("click", () => modal.classList.add("hidden"));

  function manejarSubmit(e) {
    e.preventDefault();
    limpiarErrores();

    const nombre = nombreInput.value.trim();
    const precio = precioInput.value.trim();

    if (!nombre) return mostrarError(nombreInput, "Nombre requerido");
    if (!precio || precio <= 0) return mostrarError(precioInput, "Precio inválido");

    const producto = { nombre, precio: Number(precio) };
    productos.push(producto);
    guardar();

    renderFila(producto);
    form.reset();
  }

  function renderFila({ nombre, precio }) {
    const tr = document.createElement("tr");

    const tdNombre = document.createElement("td");
    tdNombre.textContent = nombre;

    const tdPrecio = document.createElement("td");
    tdPrecio.textContent = `$${precio.toFixed(2)}`;

    const tdAccion = document.createElement("td");
    const btn = document.createElement("button");
    btn.textContent = "Eliminar";
    btn.classList.add("btn-delete");

    tdAccion.appendChild(btn);
    tr.append(tdNombre, tdPrecio, tdAccion);
    tbody.appendChild(tr);
  }

  function prepararEliminacion(e) {
    if (e.target.classList.contains("btn-delete")) {
      filaAEliminar = e.target.closest("tr");
      modal.classList.remove("hidden");
    }
  }

  function confirmarEliminacion() {
    const nombre = filaAEliminar.children[0].textContent;

    filaAEliminar.classList.add("fade-out");

    setTimeout(() => {
      filaAEliminar.remove();
      eliminarProducto(nombre);
      modal.classList.add("hidden");
    }, 300);
  }

  function eliminarProducto(nombre) {
    const index = productos.findIndex(p => p.nombre === nombre);
    productos.splice(index, 1);
    guardar();
  }

  function guardar() {
    localStorage.setItem("productos", JSON.stringify(productos));
  }

  function mostrarError(input, mensaje) {
    input.parentElement.querySelector(".error").textContent = mensaje;
  }

  function limpiarErrores() {
    document.querySelectorAll(".error").forEach(e => e.textContent = "");
  }

});