// arreglos

let frutas = ["Manzana", "Banana", "Cereza", "Durazno"];

// Acceder a elementos del arreglo
console.log("Primera fruta: " + frutas[0]);
console.log("Segunda fruta: " + frutas[1]);

// modificar un elemento del arreglo
frutas[1] = "platano";

console.log(frutas); // Muestra el arreglo modificado
// Agregar un nuevo elemento al arreglo
frutas.push("Naranja");
console.log(frutas); // Muestra el arreglo con el nuevo elemento

// Eliminar el último elemento del arreglo
frutas.pop();
console.log(frutas); // Muestra el arreglo después de eliminar el último elemento