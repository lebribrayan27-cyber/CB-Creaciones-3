
// Arreglo que contiene las rutas de las imágenes
const imagenes = [
    "img/Drago.jpg",
    "img/llavero.jpg",
    "img/maceta.jpg"
];

// Posición de la imagen actual (comienza en 0)
let indiceActual = 0;

// Obtiene los elementos del HTML mediante su ID
const imagenCarrusel = document.getElementById("imagenCarrusel");
const botonAnterior = document.getElementById("anterior");
const botonSiguiente = document.getElementById("siguiente");

// Función que actualiza la imagen del carrusel
function mostrarImagen() {
    imagenCarrusel.src = imagenes[indiceActual];
}

// Evento que se ejecuta al presionar el botón siguiente
botonSiguiente.addEventListener("click", function() {

    indiceActual++; // Avanza una posición

    // Si supera la última imagen, vuelve a la primera
    if (indiceActual >= imagenes.length) {
        indiceActual = 0;
    }

    mostrarImagen();
});

// Evento que se ejecuta al presionar el botón anterior
botonAnterior.addEventListener("click", function() {

    indiceActual--; // Retrocede una posición

    // Si supera el inicio, vuelve a la última imagen
    if (indiceActual < 0) {
        indiceActual = imagenes.length - 1;
    }

    mostrarImagen();
});