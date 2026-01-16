// array original

const numeros = [1, 5, 10, 15, 20];
//salida del vector
document.writeln("<pre>");
document.writeln("Esta es la salida de los valores del arreglo original: ");
document.writeln(numeros);

// filtrar numeros mayores a 10
const mayoresDeDiez = numeros.filter(numero => numero > 10);

// salida del nuevo arreglo filtrado
document.writeln("Estos son los numeros mayores a 10: ");
document.writeln(mayoresDeDiez); // salida: [15, 20]
document.writeln("Esta es la salida de los valores del arreglo pares ");
const pares = numeros.filter(function (numeros) {
    return numeros % 2 === 0;
});     

// salida del nuevo arreglo filtrado            
document.writeln(pares); // salida: [10, 20]
document.writeln("Esta es la salida de los valores del arreglo variables")
const variables = numeros.filter(function (numeros) {
    return numeros > 5 && numeros < 15;
});

// salida del nuevo arreglo filtrado            
document.writeln(variables); // salida: [10, 15]

// filtrar un array objetos
const personas = [
    { nombre: 'Ana', edad: 25 },
    { nombre: 'Luis', edad: 17 },
    { nombre: 'Carlos', edad: 30 },
    { nombre: 'Marta', edad: 15 }
];

const mayoresDeEdad = personas.filter(persona => persona.edad >= 18);

document.writeln("Estas son las personas mayores de edad: ");
document.writeln(mayoresDeEdad); // salida: [{ nombre: 'Ana', edad: 25 }, { nombre: 'Carlos', edad: 30 }]

document.writeln("</pre>");
