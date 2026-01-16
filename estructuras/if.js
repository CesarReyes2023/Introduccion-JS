let numeros1 = 10;
let numeros2 = 5;

if (!isNaN(numeros1) && !isNaN(numeros2)) {
    let total = numeros1 + numeros2;
    document.writeln("La suma de: " + numeros1 + " + " + numeros2 + " es igual a " + total); 
    document.writeln("El resultado es un numero valido");
} else {
    document.writeln("Uno de los valores no es un número válido");
}
