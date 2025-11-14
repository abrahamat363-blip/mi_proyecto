// Cambio de fondo al cargar
window.onload = () => {
  document.body.style.backgroundColor = '#ffeaa7';
};

// Caja de texto que cambia opacidad al hacer clic
document.querySelector('.caja-texto').addEventListener('click', function() {
  this.classList.toggle('oculto');
});

// Imagen que se mueve con clic
document.querySelector('.imagen').addEventListener('click', function() {
  this.classList.toggle('mover');
});

// Formulario con validación
document.getElementById("formulario").addEventListener("submit", function(e) {
  e.preventDefault();
  let usuario = document.getElementById("usuario");
  let clave = document.getElementById("clave");
  let boton = document.querySelector(".enviar");

  if (usuario.value === "" || clave.value === "") {
    if (usuario.value === "") usuario.classList.add("error");
    if (clave.value === "") clave.classList.add("error");
    setTimeout(() => {
      usuario.classList.remove("error");
      clave.classList.remove("error");
    }, 500);
  } else {
    boton.classList.add("enviado");
    setTimeout(() => boton.classList.remove("enviado"), 1000);
  }
});
