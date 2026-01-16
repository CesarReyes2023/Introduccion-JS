document.getElementById('formularioProducto').addEventListener('submit', function(event) {
    event.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const precio = parseFloat(document.getElementById('precio').value);
    const stock = parseInt(document.getElementById('stock').value);
    const sku = document.getElementById('sku').value.trim();

    let esValido = true;
    let Errores = '';

    // validacion de Nombre (no vacio)

    if (nombre === '') {
        esValido = false;
        Errores += 'El nombre no puede estar vacio.\n';
    }

    // validacion de Precio (no vacio)

    if (isNaN(precio) || precio <= 0) {
        esValido = false;
        Errores += 'El precio debe ser un número positivo.\n';
    }   

    // validacion de Stock (no vacio)

    if (isNaN(stock) || stock < 0) {
        esValido = false;
        Errores += 'El stock debe ser un número entero no negativo.\n';
    }

    // validacion de SKU (no vacio)

    if (sku === '') {
        esValido = false;
        Errores += 'El SKU no puede estar vacio.\n';
    }

    if (esValido) {
        alert('Producto registrado con éxito');

        // aqui podrias enviar los datos al servidor o procesarlos segun sea necesario
        // console.log({ nombre, precio, stock, sku });
        // this.submit(); // Descomenta esta linea para enviar el formulario si es valido
    } else {
        alert('Errores encontrados:\n' + Errores);
    }

    });