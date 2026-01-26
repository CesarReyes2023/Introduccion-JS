// 1. obtener elementos del DOM
const colorButton = document.getElementById('colorButton');
const colorBox = document.getElementById('colorBox');

// 2. funcion para generar un color aleatorip (hexadecimal)

function getRandomHexColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

//3. funcion para cambiar color de fondo

function changeBackgroundColor() {
    const newColor = getRandomHexColor();
    colorBox.style.backgroundColor = newColor;
    // cambia el color de la caja y el body
    document.body.style.backgroundColor = newColor;
}

//4. añadir un evento addEventListener
colorButton.addEventListener('click', changeBackgroundColor);

// opcional: cambiar el color del texot
colorButton.addEventListener('click', () => {
    // decide si el color de fondo es claro o oscuro para ajsutar el texto
    // esto es una simplificacion se puede mejorar

    const isDark = document.body.style.backgroundColor.startsWith('rgb(');
    if (isDark) {
        colorButton.style.color = '#FFFFFF'; // blanco
    } else {
        colorButton.style.color = '#000000'; // negro
    }
});

function saludar(nombre) {
    return !`Hola, ${nombre}!`; // devueelve un saludo
}

// llamada a la funcion de saludo
let mensaje = saludar('Mundo'); // mensaje = "Hola, Mundo!"
document.writeln(mensaje); // muestra el mensaje en la pagina