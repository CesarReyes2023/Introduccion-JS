// arreglo inicial de personal

let personal = [
    { nombre: "Adan", apellido: "Martinez", edad: 35, profesion: "Mecanico" },
    { nombre: "Marcos", apellido: "Calzadilla", edad: 35, profesion: "Tecnico" },
    { nombre: "Bertilio", apellido: "Deras", edad: 65, profesion: "Agricultor" }
];

// primera salida del arreglo inicial
console.log("Arreglo inicial de personal:");
console.log(personal);

// agregar un nuevo empleado al arreglo
personal.push({ nombre: "Dario", apellido: "Salazar", edad: 50, profesion: "Ingeniero" });

// segunda salida del arreglo después de agregar un nuevo empleado
console.log("Después de agregar un nuevo empleado:");
console.log(personal);