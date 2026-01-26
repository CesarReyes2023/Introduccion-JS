function crearContador() {
    let cuenta = 0; // 'cuenta' esta en el ambito externo de la funcion 'crearContador'

    return function() {
        cuenta ++; // esta funcion interna es el closure que recuerda el ambito externo
        return cuenta;
    };

}

const contador1 = crearContador(); // crea un closure con su propia 'cuenta'
const contador2 = crearContador(); // crea otro closure independiente

console.log(contador1()); // 1
console.log(contador1()); // 2
console.log(contador2()); // 1 independiente
console.log(contador1()); // 3