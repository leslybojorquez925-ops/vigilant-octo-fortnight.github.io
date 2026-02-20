const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(eventospanky){
    eventospanky.preventDefault();
    const nombre = formulario.querySelector('input[type="text"]').value;
    const correo = formulario.querySelector('input[type="email"]').value;
    const mensaje = formulario.querySelector('textarea').value;

    if (nombre === "" || correo === "" || mensaje === "") {
        alert("Por favor, complete todos los campos antes de enviar el formulario.");
        return;
    }
    alert("Su solicitud ha sido enviada de manera correcta " + nombre + " gracias por elegirnos, nos pondremos en contacto con usted a la brevedad posible.");

    formulario.reset();
});

