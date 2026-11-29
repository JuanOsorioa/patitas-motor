const Nodo = require('../src/Nodo');

// Atmenciones de Lola
const atencion1 = { fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 };
const atencion2 = { fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 };
const atencion3 = { fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 };

// Crear nodos
const nodo1 = new Nodo(atencion1);
const nodo2 = new Nodo(atencion2);
const nodo3 = new Nodo(atencion3);

// Enlazar manualmente en orden cronológico
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;
nodo3.siguiente = null;

// Referencia al primero
const cabeza = nodo1;

// Recorrido con while
console.log('=== Historial de Lola ===');
let actual = cabeza;
while (actual !== null) {
  const a = actual.dato;
  console.log(`${a.fecha} | ${a.motivo} | ${a.veterinario} | $${a.costo.toLocaleString('es-CO')}`);
  actual = actual.siguiente;
}

// Segundo recorrido: costo total
let total = 0;
actual = cabeza;
while (actual !== null) {
  total += actual.dato.costo;
  actual = actual.siguiente;
}
console.log(`\nCosto total del historial: $${total.toLocaleString('es-CO')}`);

// === Experimento: "perder" un enlace ===
console.log('\n=== Experimento: enlace perdido ===');
nodo1.siguiente = null; // se pierde el enlace al segundo nodo

actual = cabeza;
while (actual !== null) {
  console.log(`${actual.dato.fecha} | ${actual.dato.motivo}`);
  actual = actual.siguiente;
}
// Solo imprime la primera atención. Los nodos 2 y 3 quedan inalcanzables.