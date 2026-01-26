document.addEventListener("DOMContentLoaded", () => {

  
  const tabla = document.getElementById("tablaProductos");
  const tbody = tabla.querySelector("tbody");

  
  const productos = [
    {
      nombre: "Laptop",
      precio: 1200,
      cantidad: 5
    },
    {
      nombre: "Mouse",
      precio: 25,
      cantidad: 30
    },
    {
      nombre: "Teclado",
      precio: 45,
      cantidad: 20
    }
  ];

  const fragment = document.createDocumentFragment();

  productos.forEach(producto => {
    const fila = crearFilaProducto(producto);
    fragment.appendChild(fila);
  });

  tbody.appendChild(fragment);

  
  function crearFilaProducto({ nombre, precio, cantidad }) {
    const tr = document.createElement("tr");

    const tdNombre = document.createElement("td");
    tdNombre.textContent = nombre;

    const tdPrecio = document.createElement("td");
    tdPrecio.textContent = `$${precio}`;

    const tdCantidad = document.createElement("td");
    tdCantidad.textContent = cantidad;

    tr.append(tdNombre, tdPrecio, tdCantidad);
    return tr;
  }

});
