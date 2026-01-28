function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve,ms))
}

async function ejecutarConIntervalo(veces,intervaloMs) {
    let contador = 0;
    return new Promise(resolve => {
        const intervaloId = setInterval(() => {
            console.log(`Ejecucion ${++contador} de ${veces}`);
            if (contador>veces) {
                clearInterval(intervaloId);
                resolve("Proceso completado");// resuelve la promesa

            }
        }, intervaloMs);
    });
} 

// uso:

ejecutarConIntervalo(3, 1000)
.then(resultado => console.log(resultado)) // proceso completado
.catch(error => console.error(error));
    