window.addEventListener("load", function () {
  alert(
    "¡Bienvenidos!\n\nDescubrí el sabor de una de las recetas más tradicionales del norte argentino. ¡Esperamos que disfrutes esta experiencia gastronómica!",
  );
});

function cambiarfondo1() {
  document.body.classList.add("modo-oscuro");
}

function cambiarfondo2() {
  document.body.classList.remove("modo-oscuro");
}

function info() {
    alert("WEBMASTER\n\nNombre: Thomas Peralta\nDesarrollador del sitio web.\nAño: 2026\n\nTrabajo de Potrero");
}