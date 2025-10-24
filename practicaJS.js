// 1.- Cambiar contenido dinámicamente
const boton = document.getElementById("btnCambiarTexto");
const parrafo = document.getElementById("texto1");

boton.addEventListener("click", () => {
  parrafo.textContent = "Texto cambiado con JavaScript";
});

// 2.- Agregar elementos a una lista
const entrada = document.getElementById("entradaItem");
const botonAgregar = document.getElementById("btnAgregar");
const lista = document.getElementById("lista");

botonAgregar.addEventListener("click", () => {
  const texto = entrada.value.trim();
  if (texto !== "") {
    const nuevoItem = document.createElement("li");
    nuevoItem.textContent = texto;
    lista.appendChild(nuevoItem);
    entrada.value = "";
  }
});

// 3.- Mostrar/Ocultar contenido
const botonMostrarOcultar = document.getElementById("btnMostrarOcultar");
const bloque = document.getElementById("bloque");

botonMostrarOcultar.addEventListener("click", () => {
  bloque.classList.toggle("oculto");
});

// 4.- Cambiar estilos con JavaScript
const botonColor = document.getElementById("btnColor");
const parrafoColor = document.getElementById("parrafoColor");

const colores = ["red", "green", "blue"];
let indice = 0;

botonColor.addEventListener("click", () => {
  parrafoColor.style.color = colores[indice];
  indice = (indice + 1) % colores.length;
});

// 5.- Contador de clics
const botonContador = document.getElementById("btnContador");
const spanContador = document.getElementById("contador");
let cuenta = 0;

botonContador.addEventListener("click", () => {
  cuenta++;
  spanContador.textContent = cuenta;
});

// 6.- Formulario básico con validación
const formulario = document.getElementById("formulario");
const inputNombre = document.getElementById("nombre");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  if (inputNombre.value.trim() === "") {
    mensaje.textContent = "Error: el campo está vacío";
    mensaje.style.color = "red";
  } else {
    mensaje.textContent = "Formulario enviado correctamente";
    mensaje.style.color = "green";
    inputNombre.value = "";
  }
});
