const configuracion = new Map();

//agregar elementos (set)
configuracion.set('idioma', 'es');
configuracion.set('tema', 'oscuro');
configuracion.set(1,'valor numerico');

//obtener elementos (get)
console.log(configuracion.get('idioma')); // 'es'
console.log(configuracion.get('usuario'));// salida : falso

// eliminar un elemento (delete)
//configuracion.delete('tema');
//console.log(configuracion.has('tema')); // salida: falso

//tamaño del mapa (size)
console.log(configuracion.size); // salida: 2

// recorer el map (forEach o for...of)

configuracion.forEach((valor, clave) => {
    console.log(`Clave:${clave}, Valor: ${valor}`);
});

// salida:
// Clave:idioma, Valor: es
// Clave:tema, Valor: oscuro
// Clave:1, Valor: valor numerico