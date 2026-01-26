// funcion principal que acepta un callback

function procesarDatos(dato, callback) {
    console.log("Procesando datos...", dato);
    // llama la funcion callback despues de procesar los datos
    callback("Resultado de: " + dato);
}

// funcion callback (puede ser anonima o nombrada)
function mostrarResultado(resultado) {
    console.log("Callback recibido:", resultado);
}

// ejemplo de uso (sincronico)
procesarDatos("Hola", mostrarResultado);

// ejemplo asincronico usando setTimeout (un callback comun)

function esperarrYSaludar(callback) {
    setTimeout(function() {
        console.log("Esperando 2 segundos...");
        callback("Saludo asincronico"); // llama al callback despues de 2 segundos      
    }, 2000);
}

esperarrYSaludar(function(mensaje) {
    console.log("Callback asincronico recibido:", mensaje);
});