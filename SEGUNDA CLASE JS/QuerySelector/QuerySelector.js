const encabezado = document.querySelector('#encabezado');
console.log(encabezado.textContent); // muestra el texto del elemento id "encabezado"

// 2. Selecionar por una clase (usando...)

const primerParrafo = document.querySelector('.parrafoInfo');
primerParrafo.style.color = 'blue'; // cambia el color del texto del primer elemento con clase "parrafoInfo"

//3. seleccionar por etiqueta tag
const primerDiv = document.querySelector('div');
console.log(primerDiv); // muestra el primer elemento <div> en el documento

// 4. Selectores mas especificos como en CSS

const enlaceEnLista = document.querySelector('ul li a');

const elementoAnidado = document.querySelector('.contenedor #miElemento'); // elemento con id "miElemento" dentro de un contenedor con clase "contenedor"

// 5. manipular contenido

const titulo = document.querySelector('h1');
titulo.textContent = 'Hola mundo modificado'; // cambia el texto del primer <h1>

// 6. si no encuentra nada devuelve null
const noExiste = document.querySelector('.no-existe');

console.log(noExiste); // muestra null ya que no hay ningun elemento con clase "no-existe"  

// 7. usar querySelectorAll para obtener una lista (modelList)

const todosLosParrafos = document.querySelectorAll('p'); // obtiene todos los elementos <p>
todosLosParrafos.forEach(p => {
    p.style.fontWeight = 'bold '; // cambia el tamaño de fuente de todos los parrafos
});