// 1. funcion tradicional callback

const SumarTradicional = function(a, b, ) {
    return a + b;
};

// 2. Arrow function equivalente (cuerpo conciso)

const SumarFlecha = (a, b) => a + b; // retorno implicito de la suma

// 3. Con un solo parametro (parentesis opcionales)

const doble = num => num * 2;
// tambien: const doble = (num) => num * 2;

// 4. Sin parametros (parentesis obligatorios)

const saludar = () => "Hola Mundo";

// 5. con multiples lineas (requiere llaves y retunrn explicito)

const saludarComplejo = (nombre) => {
    console.log('Hola, ${nombre}!');
    return `Saludos, ${nombre}!`;
};

// 6. Devolviendo un objeto (llaves deben estar en parentesis)

const crearPersona = (nombre, edad) => ({ nombre: nombre, edad: edad });

console.log(SumarTradicional(7,4)); // 11
console.log(SumarFlecha(5,3)); // 8
console.log(doble(10)); // 20
console.log(saludar()); // "Hola Mundo"
console.log(saludarComplejo("Ana")); // "Saludos, Ana!"
console.log(crearPersona("Luis", 30)); // { nombre: "Luis", edad: 30 }

