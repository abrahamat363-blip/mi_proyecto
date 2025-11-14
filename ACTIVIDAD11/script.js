
const addItemBtn = document.getElementById("addItemBtn");
const itemList = document.getElementById("itemList");
const newItemInput = document.getElementById("newItemInput");

addItemBtn.addEventListener("click", () => {
  const inputValue = newItemInput.value.trim();
  if (inputValue === "") {
    alert("Por favor, escribe algo para agregar a la lista.");
    return;
  }

  const li = document.createElement("li");
  li.classList.add("list-item");
  li.textContent = inputValue;

  // Botón de eliminar
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Eliminar";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    li.classList.add("fade-out");
    setTimeout(() => li.remove(), 400);
  });

  li.appendChild(deleteBtn);
  itemList.appendChild(li);
  newItemInput.value = ""; // limpiar input
  newItemInput.focus();
});

// === VALIDACIÓN DEL FORMULARIO ===
const form = document.getElementById("contactForm");
const formResult = document.getElementById("formResult");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "") {
    alert("Por favor, ingresa tu nombre.");
    return;
  }

  const emailRegex = /^[^@]+@[^@]+\.[a-z]{2,}$/i;
  if (!emailRegex.test(email)) {
    alert("El correo electrónico no es válido.");
    return;
  }

  if (message.length < 5) {
    alert("El mensaje es demasiado corto (mínimo 5 caracteres).");
    return;
  }

  formResult.innerHTML = `
    <h3>Resumen del formulario:</h3>
    <p><strong>Nombre:</strong> ${name}</p>
    <p><strong>Correo:</strong> ${email}</p>
    <p><strong>Mensaje:</strong> ${message}</p>
  `;

  form.reset();
});
