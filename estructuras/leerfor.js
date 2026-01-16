const usuarios = [
    {id: 1, nombre: "Cesar", edad: 28, ciudad: "Madrid"},
    {id: 2, nombre: "Ana", edad: 22, ciudad: "Barcelona"},
    {id: 3, nombre: "Luis", edad: 35, ciudad: "Valencia"}
];

document.writeln(usuarios[1].nombre); // Ana
document.writeln(usuarios[2].edad); //22

// el comando map elimina el ultimo de los items del vector

const nombres = usuarios.map(usuario => usuario.nombre);
document.writeln(nombres); // ["Cesar", "Ana", "Luis"]

// esta indicacion (.push) agrega un nuevo item al vector

usuarios.push({id: 4, nombre: "Marta", edad: 29, ciudad: "Sevilla"});
document.writeln(usuarios);

for (const usuario of usuarios) {
    document.writeln(`${usuario.id}, Nombre: ${usuario.nombre}, Edad: ${usuario.edad}, Ciudad: ${usuario.ciudad}`);
}