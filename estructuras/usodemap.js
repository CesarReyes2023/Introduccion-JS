// uso de la funcion map

// cambia o sustituye el contenido de casa parte del arreglo

const numeros = [1, 2, 3, 4,];

// usando .map() para duplicar los numeros
const duplicados = numeros.map(function(numero) {
    return numero * 2;
});

document.writeln(duplicados); // [2, 4, 6, 8]
document.writeln(numeros); // [1, 2, 3, 4] (el arreglo original permanece sin cambios)