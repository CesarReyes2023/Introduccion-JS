const boton = document.getElementById('miBoton');
const mensaje = document.getElementById('mensaje');

// 2. Definir la funcion que se ejecutara
function cambiarFondo() {
    const colores = ['#FF5733', '#33FF57', '#3357FF', '#F333FF', '#33FFF5'];
    const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
    document.body.style.backgroundColor = colorAleatorio;
    mensaje.textContent = ` ${colorAleatorio}`;
    parrafo.style.backgroundColor = '#e0f7fa'
}

// 3. Añadir el event listener

boton.addEventListener ('click', cambiarFondo);

// ejemplo con funcion flecha (mas moderna y concisa)
/*
boton.addEventListener('click') () => {
    const color = 'lightblue';
    document.body.style.backgroundColor = color
    mensaje.textContent =' Enfondo cambio a ${color}'
});
*/

     