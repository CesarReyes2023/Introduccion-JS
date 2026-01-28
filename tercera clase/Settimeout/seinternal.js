// sintaxis: setInternal (funcion, delay,arg1, arg2)
// Ejemplo: muestra un mensaje en consola cada segundo(1000ms)

let contador = 0;

const intervalId = setInterval(() => {
    contador++;
    console.log(`Contador: ${contador}`);
    if (contador >= 5) {
        //detiene la ejecucion despues de 5 veces
        clearInterval(intervalId);
        console.log("!Intervalo detenido¡")
        console.writeln("!Intervalo detenido¡")
    }
}, 1000);

// para cancelar:
// clearInterval(intervalId);