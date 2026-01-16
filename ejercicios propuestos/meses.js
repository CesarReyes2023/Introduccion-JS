// arreglo con todos los meses del año
const meses = [
    "Enero", "Febrero", "Marzo", "Abril",
    "Mayo", "Junio", "Julio", "Agosto",
    "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

// meses con dias de asueto
const mesesAsueto = [
    "Enero", "Marzo", "Mayo", "Junio", "Agosto", "Septiembre", "Noviembre", "Diciembre"
];

// filtrar meses sin vacaciones
const mesesSinAsueto = meses.filter(mes => !mesesAsueto.includes(mes));



// mostrar en consola
console.log("Meses del año: ", meses);
console.log("Meses con dias de asueto: ", mesesAsueto);
console.log("Meses sin dias de asueto: ", mesesSinAsueto);