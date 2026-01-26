// crear un map vacio

const miMapa = new Map();

// Añadir elementos ((clave, valor))
miMapa.set('nombre', 'Juan');
miMapa.set('edad', 30);
miMapa.set(1, 'uno'); // las claves pueden ser de cualquier tipo
miMapa.set(true, 'verdadero');

// obtener un valor 

console.log(miMapa.get('nombre')); // 'Juan'
console.log(miMapa.get(1)); // 'uno'
console.log(miMapa.get('edad')); // 30

// verificar si una clave existe
console.log(miMapa.has('edad')); // true
console.log(miMapa.has('apellido')); // false

// tamaño del mapa
console.log(miMapa.size); // 4

// iterar sobre el map (mantiente el orden de insercion)
for (const [clave, valor] of miMapa) {
    console.log(clave, valor);
}

// eliminar un elemento
miMapa.delete(true);
console.log(miMapa.has(true)); // false

// limpiar todo el mapa
miMapa.clear();
console.log(miMapa.size); // 0

// Re-llenar el mapa para demostrar otras funcionalidades
miMapa.set('nombre', 'Juan');
miMapa.set('edad', 30);
miMapa.set(1, 'uno');

// obtener todas las claves
const claves = miMapa.keys();
for (const clave of claves) {
    console.log('Clave:', clave);
}

// obtener todos los valores
const valores = miMapa.values();
for (const valor of valores) {
    console.log('Valor:', valor);
}   
// obtener todas las entradas
const entradas = miMapa.entries();

for (const [clave, valor] of entradas) {
    console.log('Entrada:', clave, valor);
}

// convertir map a array
const mapaArray = Array.from(miMapa);
console.log(mapaArray); // [['nombre', 'Juan'], ['edad', 30], [1, 'uno']]

// convertir array a map
const nuevoMapa = new Map(mapaArray);
console.log(nuevoMapa.get('nombre')); // 'Juan'


