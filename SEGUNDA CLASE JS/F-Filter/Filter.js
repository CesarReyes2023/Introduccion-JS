const numeros = [-5, 7, -10, 22, 3, -1];

// filtrar solo numeros positivos usando funcion de fleca

const positivos = numeros.filter(num => num > 0);

console.log(positivos); // [7, 22, 3]

// filtrar objetos po una propiedad

const usuarios = [
  { nombre: 'Ana', activo: true },
  { nombre: 'Luis', activo: false },
  { nombre: 'Marta', activo: true }
];

const usuariosActivos = usuarios.filter(usuario => usuario.activo);

console.log(usuariosActivos); 
// [{ nombre: 'Ana', activo: true }, { nombre: 'Marta', activo: true }]

const usuariosInactivos = usuarios.filter(usuario => !usuario.activo);

console.log(usuariosInactivos); 

// [{ nombre: 'Luis', activo: false }]