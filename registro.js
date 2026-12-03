
//const formulario = document.getElementById("formRegistro");
//const mensaje = document.getElementById("mensajeRegistro");

//formulario.addEventListener("submit", function (evento) {
  //  evento.preventDefault();

    //const nombre = document.getElementById("nombre").value.trim();
    //const celular = document.getElementById("celular").value.trim();
    //const correo = document.getElementById("correo").value.trim();

    //if (nombre === "" || celular === "" || correo === "") {
        //mensaje.textContent = "Por favor, completa todos los campos.";
      //  return;
    //}

    //if (!/^\d{9}$/.test(celular)) {
      //  mensaje.textContent = "Ingresa un celular válido de 9 dígitos.";
    //    return;
  //  }

  //  mensaje.textContent = "¡Registro validado! Bienvenido a Berry Gummies.";

    //setTimeout(function () {
      //  window.location.href = "puntos.html";
    //}, 1500);
//});
//


const formulario = document.getElementById("formRegistro");
const mensaje = document.getElementById("mensajeRegistro");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const celular = document.getElementById("celular").value.trim();
    const correo = document.getElementById("correo").value.trim();

    if (!/^\d{9}$/.test(celular)) {
        mensaje.textContent = "Ingresa un celular válido de 9 dígitos.";
        return;
    }

    // Datos temporales para la demo
    localStorage.setItem("berryNombre", nombre);
    localStorage.setItem("berryCelular", celular);
    localStorage.setItem("berryCorreo", correo);

    mensaje.textContent = "¡Registro listo! Vamos al cuestionario...";

    setTimeout(function () {
        window.location.href = "quiz.html";
    }, 1000);
});
