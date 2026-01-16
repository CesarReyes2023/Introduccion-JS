const usuarios = [

    {id: 1, nombre: "Cesar", edad: 28, ciudad: "Madrid"},
    {id: 2, nombre: "Ana", edad: 22, ciudad: "Barcelona"},
    {id: 3, nombre: "Luis", edad: 35, ciudad: "Valencia"},
];

console.log(usuarios [1].nombre); // Ana
console.log(usuarios [2].edad);

// el comando map elimina el ultimo de los items del vector

const nombres = usuarios.map(usuario => usuario.nombre);
console.log(nombres); // ["Cesar", "Ana", "Luis"]

// esta indicacion (.push) agrega un nuevo item al vector

usuarios.push({id: 4, nombre: "Marta", edad: 29, ciudad: "Sevilla"});
console.log(usuarios);
