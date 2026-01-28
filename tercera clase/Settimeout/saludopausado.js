// ejemplo practico combinado

function saludar(nombre) {
    console.log (`!Hola, ${nombre}¡`);
}

// ejecutar saludad('mundo') en 2 segundos

const miTimeout = setTimeout(saludar, 2000, 'Mundo');

// ejecutar saludar repetidor cada 1.5 segundos
const miIntervalo = setInterval(saludar, 1500, 'repetidor')

// si quieres detener el intervalo despues de 6 segundos:

setTimeout(() => {
    clearInterval(miIntervalo);
    console.log("¡Intervalo de repeetidor detenido!");

}, 6000);

// si quieres detener el timeout antes de que se ejecute:
// clearTimeout(miTimeout);


