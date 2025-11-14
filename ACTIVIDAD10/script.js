const canvas = document.getElementById("miCanvas");
const ctx = canvas.getContext("2d");
let intervalo;

function limpiarCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (intervalo) clearInterval(intervalo);
}

// ===========================
// 1️⃣ Introducción a Canvas
// ===========================
function ejemplo1() {
  limpiarCanvas();
  ctx.fillStyle = "skyblue";
  ctx.fillRect(50, 50, 100, 80);
  ctx.font = "20px Arial";
  ctx.fillStyle = "black";
  ctx.fillText("Ejemplo 1: Rectángulo Básico", 180, 200);
}

// ===========================
// 2️⃣ Figuras Básicas
// ===========================
function ejemplo2() {
  limpiarCanvas();

  // Rectángulo
  ctx.fillStyle = "lightgreen";
  ctx.fillRect(50, 50, 150, 100);

  // Círculo
  ctx.beginPath();
  ctx.arc(300, 150, 50, 0, Math.PI * 2);
  ctx.fillStyle = "orange";
  ctx.fill();

  // Línea
  ctx.beginPath();
  ctx.moveTo(50, 300);
  ctx.lineTo(400, 400);
  ctx.strokeStyle = "blue";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.font = "18px Arial";
  ctx.fillStyle = "black";
  ctx.fillText("Ejemplo 2: Figuras Básicas", 180, 380);
}

// ===========================
// 3️⃣ Gráfico Interactivo
// ===========================
let color = "red";
function ejemplo3() {
  limpiarCanvas();
  dibujarCirculo();
  canvas.onclick = () => {
    color = color === "red" ? "purple" : "red";
    dibujarCirculo();
  };
  ctx.font = "18px Arial";
  ctx.fillStyle = "black";
  ctx.fillText("Haz clic para cambiar el color", 170, 380);
}

function dibujarCirculo() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  ctx.arc(300, 200, 80, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

// ===========================
// 4️⃣ Gráfico de Barras
// ===========================
function ejemplo4() {
  limpiarCanvas();

  const ventas = [100, 200, 150, 300, 250];
  const etiquetas = ["Ene", "Feb", "Mar", "Abr", "May"];

  // Ejes
  ctx.beginPath();
  ctx.moveTo(50, 350);
  ctx.lineTo(550, 350);
  ctx.moveTo(50, 350);
  ctx.lineTo(50, 50);
  ctx.strokeStyle = "black";
  ctx.stroke();

  // Barras
  const anchoBarra = 80;
  for (let i = 0; i < ventas.length; i++) {
    const x = 70 + i * (anchoBarra + 10);
    const y = 350 - ventas[i];
    ctx.fillStyle = "skyblue";
    ctx.fillRect(x, y, anchoBarra, ventas[i]);
    ctx.fillStyle = "black";
    ctx.fillText(etiquetas[i], x + 25, 370);
  }

  ctx.font = "18px Arial";
  ctx.fillText("Ejemplo 4: Gráfico de Ventas", 180, 30);
}

// ===========================
// 5️⃣ Canvas Responsivo
// ===========================
function ejemplo5() {
  limpiarCanvas();
  window.onresize = () => ajustarCanvas();
  ajustarCanvas();

  function ajustarCanvas() {
    canvas.width = window.innerWidth - 40;
    canvas.height = window.innerHeight - 150;
    ctx.fillStyle = "teal";
    ctx.fillRect(canvas.width / 4, canvas.height / 4, canvas.width / 2, canvas.height / 2);
    ctx.font = "20px Arial";
    ctx.fillStyle = "white";
    ctx.fillText("Ejemplo 5: Canvas Responsivo", 50, 50);
  }
}

// ===========================
// 6️⃣ Visualización en Tiempo Real
// ===========================
function ejemplo6() {
  limpiarCanvas();
  const datos = [];

  function dibujarGrafico() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.moveTo(50, 350);
    datos.forEach((valor, i) => {
      const x = 50 + i * 30;
      const y = 350 - valor;
      ctx.lineTo(x, y);
    });
    ctx.strokeStyle = "green";
    ctx.stroke();
    ctx.font = "18px Arial";
    ctx.fillText("Ejemplo 6: Datos en Tiempo Real", 160, 30);
  }

  intervalo = setInterval(() => {
    if (datos.length > 15) datos.shift();
    datos.push(Math.floor(Math.random() * 300) + 50);
    dibujarGrafico();
  }, 1000);
}

// ===========================
// Cambio entre ejemplos
// ===========================
function mostrarEjemplo(n) {
  switch (n) {
    case 1: ejemplo1(); break;
    case 2: ejemplo2(); break;
    case 3: ejemplo3(); break;
    case 4: ejemplo4(); break;
    case 5: ejemplo5(); break;
    case 6: ejemplo6(); break;
  }
}

// Mostrar el primer ejemplo al cargar
ejemplo1();
