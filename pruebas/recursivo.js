const ListaEnlazada = require("../src/ListaEnlazada");

const listaGrande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  listaGrande.agregarAlFinal({
    fecha: "01/01",
    motivo: `Atención #${i + 1}`,
    veterinario: "Dra. Ríos",
    costo: 1000,
  });
}

try {
  console.log("Tamaño recursivo:", listaGrande.tamanioRecursivo());
} catch (error) {
  console.error("Error capturado:", error.name, "-", error.message);
}