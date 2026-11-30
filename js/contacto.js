// Obtiene el formulario mediante su ID
const formulario = document.getElementById("formularioContacto");

// Evento que se ejecuta al enviar el formulario
formulario.addEventListener("submit", function(evento) {

    // Evita que la página se recargue al enviar
    evento.preventDefault();

    // Obtiene los datos ingresados y elimina espacios de los extremos
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    // Valida que el nombre tenga al menos 3 caracteres
    if (nombre.length < 3) {
        document.getElementById("errorNombre").textContent =
            "El nombre debe tener al menos 3 caracteres.";
        return; // Detiene la ejecución si hay un error
    } else {
        document.getElementById("errorNombre").textContent = "";
    }

    // Expresión regular que valida correos .com y .com.ar
    const expresionCorreo = /^[^\s@]+@[^\s@]+\.com(\.ar)?$/i;

    // test() comprueba si el correo cumple el formato
    if (!expresionCorreo.test(correo)) {
        document.getElementById("errorCorreo").textContent =
            "Ingresá un correo electrónico válido.";
        return;
    } else {
        document.getElementById("errorCorreo").textContent = "";
    }

    // Expresión regular que admite entre 10 y 15 números
    const expresionTelefono = /^[0-9]{10,15}$/;

    // Validación del teléfono
    if (!expresionTelefono.test(telefono)) {
        document.getElementById("errorTelefono").textContent =
            "Ingresá un teléfono válido de 10 a 15 números.";
        return;
    } else {
        document.getElementById("errorTelefono").textContent = "";
    }

    // Valida que el mensaje tenga al menos 10 caracteres
    if (mensaje.length < 10) {
        document.getElementById("errorMensaje").textContent =
            "La consulta debe tener al menos 10 caracteres.";
        return;
    } else {
        document.getElementById("errorMensaje").textContent = "";
    }

    // CONTENEDOR DEL RESULTADO

    const resultado = document.getElementById("resultado");

    // Elimina el contenido anterior del resultado
    resultado.innerHTML = "";

    // Crea un título HTML desde JavaScript
    const titulo = document.createElement("h2");
    titulo.textContent = "Resumen de tu consulta";

    // Crea un párrafo con los datos ingresados
    const datos = document.createElement("p");
    datos.textContent = "Nombre: " + nombre +
        " | Correo: " + correo +
        " | Teléfono: " + telefono +
        " | Consulta: " + mensaje;

    // Agrega los elementos creados al contenedor
    resultado.appendChild(titulo);
    resultado.appendChild(datos);

    // BOTÓN DE WHATSAPP

    // Crea un enlace HTML
    const botonWhatsApp = document.createElement("a");

    // Construye el mensaje de WhatsApp
    // \n genera un salto de línea
    const textoWhatsApp =
        "Hola, quiero realizar una consulta en CB Creaciones 3D." +
        "\nNombre: " + nombre +
        "\nCorreo: " + correo +
        "\nTeléfono: " + telefono +
        "\nConsulta: " + mensaje;

    // Genera el enlace con el mensaje preparado
    // encodeURIComponent adapta el texto al formato de una URL
    botonWhatsApp.href =
        "https://wa.me/5492664682515?text=" +
        encodeURIComponent(textoWhatsApp);

    botonWhatsApp.textContent = "Enviar consulta por WhatsApp";

    // Abre el enlace en una nueva pestaña
    botonWhatsApp.target = "_blank";

    // Medida de seguridad para enlaces externos
    botonWhatsApp.rel = "noopener noreferrer";

    // Agrega el botón al contenedor del resultado
    resultado.appendChild(botonWhatsApp);
});