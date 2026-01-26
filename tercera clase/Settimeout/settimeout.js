// sintaxis : setTimeout (funcion delay, arg, arg2, ...)

// ejemplo: Muestra un mensaje en consola despues de 3 segundos (3000ms)

const timeoutId = setTimeout(() => {

    document.writeln("Hola esto se ejecuta una sola vez")
    console.log("Hola esto se ejecuta solo una vez")

}, 30000);

// Para cancelar:
// clearTimeout(timeoutId);