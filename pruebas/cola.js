const Cola = require('../src/Cola');

const turnos = [
  { mascota: 'Lola',  tutor: 'Ana',   horaLlegada: '08:00', motivo: 'Vacunación' },
  { mascota: 'Toby',  tutor: 'Luis',  horaLlegada: '08:05', motivo: 'Cojera' },
  { mascota: 'Mía',   tutor: 'Sara',  horaLlegada: '08:10', motivo: 'Esterilización' },
  { mascota: 'Max',   tutor: 'Pedro', horaLlegada: '08:15', motivo: 'Revisión piel' },
  { mascota: 'Luna',  tutor: 'Caro',  horaLlegada: '08:20', motivo: 'Intoxicación' },
];

const cola = new Cola();
turnos.forEach((t) => cola.encolar(t));

console.log('=== FIFO con nodos ===');
console.log('tamanio:', cola.tamanio());
console.log('frente :', cola.verFrente().mascota);

const salida = [];
while (!cola.estaVacia()) {
  salida.push(cola.desencolar().mascota);
}
console.log('orden de salida:', salida.join(' → '));
console.log('¿mismo orden que entraron?',
  JSON.stringify(salida) === JSON.stringify(turnos.map((t) => t.mascota)));

console.log('\n=== Desencolar en cola vacía ===');
console.log('resultado:', cola.desencolar()); // null
console.log('estaVacia:', cola.estaVacia());
console.log('frente:', cola.frente, '| final:', cola.final);

console.log('\n=== Comparación: Cola con nodos vs Array.push/shift (100.000 turnos) ===');

const N = 100000;

// Cola con nodos
console.time('Cola nodos: encolar 100k');
const colaNodos = new Cola();
for (let i = 0; i < N; i++) colaNodos.encolar({ id: i });
console.timeEnd('Cola nodos: encolar 100k');

console.time('Cola nodos: desencolar 100k');
while (!colaNodos.estaVacia()) colaNodos.desencolar();
console.timeEnd('Cola nodos: desencolar 100k');

// Arreglo con push / shift
console.time('Array: push 100k');
const arr = [];
for (let i = 0; i < N; i++) arr.push({ id: i });
console.timeEnd('Array: push 100k');

console.time('Array: shift 100k');
while (arr.length > 0) arr.shift();
console.timeEnd('Array: shift 100k');