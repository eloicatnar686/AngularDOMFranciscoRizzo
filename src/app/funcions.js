// Ejercicio 3
export function yellowSubmarine(id) {

  let titulo = document.getElementById(id);

  if (titulo) {
    titulo.style.color = "yellow";
  }
}

// Ejercicio 4
export function changeSize(id) {

  let tabla = document.getElementById(id);

  if (tabla) {
    tabla.style.width = "500px";
    tabla.style.height = "200px";
  }
}
