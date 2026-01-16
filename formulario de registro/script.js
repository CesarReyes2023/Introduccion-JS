document.addEventListener("DOMContentLoaded", function() {
    const formulario = document.getElementById("formProducto");

    formulario.addEventListener("submit", function(event) {
        event.preventDefault(); 

        
        let nombre = document.getElementById("nombre").value;
        let precio = document.getElementById("precio").value; 
        let cantidad = document.getElementById("cantidad").value;

        
        if (nombre === "" || precio === "" || cantidad === "") {
            alert("Por favor, complete todos los campos.");
            return;
        }

        // Crear un objeto producto
        let producto = {
            nombre: nombre,
            precio: parseFloat(precio), // Convertir a número decimal
            cantidad: parseInt(cantidad) // Convertir a número entero
        };

        
        console.log("Producto registrado:", producto);
        alert("Producto registrado con éxito: " + nombre);

        
        formulario.reset();
    });
});
