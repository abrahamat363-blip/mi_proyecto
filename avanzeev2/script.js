// Función: mostrar mapa con animación
function openMap() {
  const login = document.getElementById('login');
  const map = document.getElementById('map-screen');

  login.classList.add('fade-out');

  // Esperar que termine la animación antes de cambiar
  setTimeout(() => {
    login.style.display = 'none';
    map.style.display = 'flex';
    map.classList.remove('fade-out');
    map.classList.add('fade-in');
  }, 500);
}

// Función: regresar al login
function goBack() {
  const login = document.getElementById('login');
  const map = document.getElementById('map-screen');

  map.classList.add('fade-out');

  setTimeout(() => {
    map.style.display = 'none';
    login.style.display = 'flex';
    login.classList.remove('fade-out');
    login.classList.add('fade-in');
  }, 500);
}
