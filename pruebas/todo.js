const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const {
  catalogo,
  contarServicios,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require("../src/dominio/catalogo");

let fallas = 0;

function probar(nombre, condicion) {
  if (condicion) {
    console.log(`[OK] ${nombre}`);
  } else {
    fallas++;
    console.log(`[FALLA] ${nombre}`);
  }
}

// Nodo
const n1 = new Nodo("A");
const n2 = new Nodo("B");
n1.siguiente = n2;
probar("Nodo: enlace básico y dato", n1.dato === "A" && n1.siguiente === n2 && n2.siguiente === null);

// ListaEnlazada (caso normal y casos borde)
const lista = new ListaEnlazada();
probar("ListaEnlazada: vacía al inicio", lista.estaVacia() && lista.obtenerTamanio() === 0);
lista.agregarAlFinal("1");
lista.agregarAlInicio("0");
lista.agregarAlFinal("2");
probar("ListaEnlazada: inserción inicio/final y orden", JSON.stringify(lista.aArreglo()) === JSON.stringify(["0", "1", "2"]));
lista.eliminar((x) => x === "1");
probar("ListaEnlazada: eliminar intermedio y tamaño", lista.obtenerTamanio() === 2 && !lista.buscar((x) => x === "1"));

// Cola (FIFO y borde vacía)
const cola = new Cola();
probar("Cola: desencolar vacía devuelve null", cola.desencolar() === null && cola.estaVacia());
cola.encolar("Lola");
cola.encolar("Toby");
probar("Cola: verFrente respeta FIFO sin sacar", cola.verFrente() === "Lola" && cola.desencolar() === "Lola");

// Pila (LIFO y borde vacía)
const pila = new Pila();
probar("Pila: desapilar vacía devuelve null", pila.desapilar() === null && pila.estaVacia());
pila.apilar("Paso 1");
pila.apilar("Paso 2");
probar("Pila: orden LIFO", pila.desapilar() === "Paso 2" && pila.verTope() === "Paso 1");

// RegistroClinico, Recepcion y Editor
const reg = new RegistroClinico();
const rec = new Recepcion();
const ed = new Editor(reg);

rec.registrarLlegada({ mascota: "General1", tipo: "General" });
rec.registrarLlegada({ mascota: "Urgencia1", tipo: "Urgencia" });
probar("Recepcion: prioriza urgencias sobre generales", rec.llamarSiguiente().mascota === "Urgencia1");

ed.agregar("Lola", { fecha: "02/02", motivo: "Vacuna", veterinario: "Dra. Ríos", costo: 85000 });
probar("Editor: agrega al historial", reg.obtenerHistorial("Lola").obtenerTamanio() === 1);
ed.deshacer();
probar("Editor: deshacer revierte agregación", reg.obtenerHistorial("Lola").obtenerTamanio() === 0);
ed.rehacer();
probar("Editor: rehacer reaplica agregación", reg.obtenerHistorial("Lola").obtenerTamanio() === 1);

// Catálogo recursivo
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
probar("Catalogo: contarServicios > 0 y profundidad >= 3", contarServicios(catalogo) >= 9 && profundidad(catalogo) >= 3);
probar("Catalogo: buscarServicio y rutaDeServicio", buscarServicio(catalogo, "Gata")?.precio === 280000 && rutaDeServicio(catalogo, "Gata")?.includes("Cirugías"));
probar("Catalogo: precioPaquete Cirugías es 702000", precioPaquete(cirugias) === 702000);
probar("Catalogo: servicio inexistente devuelve null", buscarServicio(catalogo, "NoExiste") === null && rutaDeServicio(catalogo, "NoExiste") === null);

console.log(`\nResumen: ${fallas === 0 ? "TODAS LAS PRUEBAS OK" : `${fallas} FALLA(S)`}`);
process.exit(fallas === 0 ? 0 : 1);