const ListaEnlazada = require('../src/ListaEnlazada');

function verificar(descripcion, condicion) {
  console.log(`${condicion ? '✅' : '❌'} ${descripcion}`);
}

console.log('=== MINIRETO 2: inserción y recorrido ===');

// Caso 1: lista vacía
let l = new ListaEnlazada();
verificar('Lista vacía: estaVacia() es true', l.estaVacia() === true);
verificar('Lista vacía: tamanio = 0', l.obtenerTamanio() === 0);

// Caso 2: agregar al final en lista vacía
l.agregarAlFinal('A');
verificar('Lista con 1 nodo: cabeza === cola', l.cabeza === l.cola);
verificar('Lista con 1 nodo: tamanio = 1', l.obtenerTamanio() === 1);

// Caso 3: agregar al inicio en lista vacía
l = new ListaEnlazada();
l.agregarAlInicio('B');
verificar('Inicio en vacía: cabeza === cola', l.cabeza === l.cola);
verificar('Inicio en vacía: tamanio = 1', l.obtenerTamanio() === 1);

// Caso 4: agregar al final en lista con un nodo
l.agregarAlFinal('C');
verificar('Fin con 1 nodo: aArreglo = [B, C]', JSON.stringify(l.aArreglo()) === JSON.stringify(['B', 'C']));
verificar('Fin con 1 nodo: cola.dato = C', l.cola.dato === 'C');

// Caso 5: agregar al inicio en lista con varios nodos
l.agregarAlInicio('A');
verificar('Inicio con varios: aArreglo = [A, B, C]', JSON.stringify(l.aArreglo()) === JSON.stringify(['A', 'B', 'C']));
verificar('Inicio con varios: cabeza.dato = A', l.cabeza.dato === 'A');

// Caso 6: agregar al final en lista con varios nodos
l.agregarAlFinal('D');
verificar('Fin con varios: aArreglo = [A, B, C, D]', JSON.stringify(l.aArreglo()) === JSON.stringify(['A', 'B', 'C', 'D']));
verificar('Fin con varios: tamanio = 4', l.obtenerTamanio() === 4);

console.log('\n=== MINIRETO 3: búsqueda, inserción y eliminación ===');

// Búsqueda
verificar('buscar(B) devuelve B', l.buscar((d) => d === 'B') === 'B');
verificar('buscar(Z) devuelve null', l.buscar((d) => d === 'Z') === null);

// Insertar después
l.insertarDespuesDe((d) => d === 'C', 'C2');
verificar('insertar después de C: aArreglo = [A, B, C, C2, D]',
  JSON.stringify(l.aArreglo()) === JSON.stringify(['A', 'B', 'C', 'C2', 'D']));
verificar('insertar después de D (cola): cola.dato = D2',
  (l.insertarDespuesDe((d) => d === 'D', 'D2'), l.cola.dato) === 'D2');

// Eliminar en lista vacía
let v = new ListaEnlazada();
verificar('eliminar en lista vacía devuelve null', v.eliminar((d) => d === 'X') === null);

// Eliminar el único nodo
let u = new ListaEnlazada();
u.agregarAlFinal('único');
const datoUnico = u.eliminar((d) => d === 'único');
verificar('eliminar único: devuelve "único"', datoUnico === 'único');
verificar('eliminar único: cabeza === null', u.cabeza === null);
verificar('eliminar único: cola === null', u.cola === null);
verificar('eliminar único: tamanio = 0', u.obtenerTamanio() === 0);

// Eliminar la cabeza
let c = new ListaEnlazada();
c.agregarAlFinal('X'); c.agregarAlFinal('Y'); c.agregarAlFinal('Z');
c.eliminar((d) => d === 'X');
verificar('eliminar cabeza: aArreglo = [Y, Z]', JSON.stringify(c.aArreglo()) === JSON.stringify(['Y', 'Z']));
verificar('eliminar cabeza: cabeza.dato = Y', c.cabeza.dato === 'Y');

// Eliminar la cola
c.eliminar((d) => d === 'Z');
verificar('eliminar cola: cola.dato = Y', c.cola.dato === 'Y');
verificar('eliminar cola: cola.siguiente = null', c.cola.siguiente === null);
verificar('eliminar cola: tamanio = 1', c.obtenerTamanio() === 1);

// Eliminar algo que no existe
const antes = c.obtenerTamanio();
const res = c.eliminar((d) => d === 'ZZZ');
verificar('eliminar inexistente devuelve null', res === null);
verificar('eliminar inexistente no cambia tamanio', c.obtenerTamanio() === antes);