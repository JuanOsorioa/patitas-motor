const Recepcion = require('./Recepcion');
const RegistroClinico = require('./RegistroClinico');
const Editor = require('./Editor');

function aMinutos(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function aHora(min) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

const llegadas = [
  { hora: '08:00', mascota: 'Toby',  tutor: 'Ana',   tipo: 'General',  motivo: 'Control de vacunas',       costo: 50000 },
  { hora: '08:05', mascota: 'Max',   tutor: 'Luis',  tipo: 'General',  motivo: 'Revisión de piel',         costo: 60000 },
  { hora: '08:10', mascota: 'Luna',  tutor: 'Caro',  tipo: 'Urgencia', motivo: 'Intoxicación',             costo: 200000 },
  { hora: '08:20', mascota: 'Simón', tutor: 'Pedro', tipo: 'General',  motivo: 'Corte de uñas',            costo: 30000 },
  { hora: '08:25', mascota: 'Kira',  tutor: 'Sara',  tipo: 'Urgencia', motivo: 'Herida en pata',           costo: 120000 },
  { hora: '08:40', mascota: 'Nala',  tutor: 'Juan',  tipo: 'General',  motivo: 'Desparasitación',          costo: 45000 },
  { hora: '09:00', mascota: 'Rocky', tutor: 'Elena', tipo: 'Urgencia', motivo: 'Dificultad para respirar', costo: 180000 },
];

const DURACION = 20;

const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

const pendientes = llegadas
  .map((t) => ({ ...t, minutosLlegada: aMinutos(t.hora) }))
  .sort((a, b) => a.minutosLlegada - b.minutosLlegada);

const atenciones = [];
let reloj = pendientes.length > 0 ? pendientes[0].minutosLlegada : 0;
let consultorioLibreEn = 0;
let pendienteIdx = 0;

while (
  pendienteIdx < pendientes.length ||
  recepcion.hayPacientes() ||
  consultorioLibreEn > reloj
) {
  // 1. Registrar llegadas hasta el minuto actual
  while (
    pendienteIdx < pendientes.length &&
    pendientes[pendienteIdx].minutosLlegada <= reloj
  ) {
    recepcion.registrarLlegada(pendientes[pendienteIdx]);
    pendienteIdx++;
  }

  // 2. Si el consultorio está libre y hay pacientes, atender por prioridad
  if (reloj >= consultorioLibreEn && recepcion.hayPacientes()) {
    const turno = recepcion.llamarSiguiente();
    const horaAtencion = reloj;
    const horaFin = reloj + DURACION;
    consultorioLibreEn = horaFin;

    atenciones.push({
      mascota: turno.mascota,
      tutor: turno.tutor,
      tipo: turno.tipo,
      motivo: turno.motivo,
      costo: turno.costo,
      horaLlegada: turno.hora,
      horaAtencion: aHora(horaAtencion),
      espera: horaAtencion - turno.minutosLlegada,
    });

    editor.agregar(turno.mascota, {
      fecha: aHora(horaAtencion),
      motivo: turno.motivo,
      veterinario: 'Dr. Patitas',
      costo: turno.costo,
    });
  }

  // 3. Avanzar al siguiente evento relevante (fin de consulta o próxima llegada)
  const proximaLlegada =
    pendienteIdx < pendientes.length ? pendientes[pendienteIdx].minutosLlegada : Infinity;

  if (consultorioLibreEn > reloj && proximaLlegada > reloj) {
    reloj = Math.min(consultorioLibreEn, proximaLlegada);
  } else if (consultorioLibreEn > reloj) {
    reloj = consultorioLibreEn;
  } else if (proximaLlegada !== Infinity) {
    reloj = Math.max(reloj + 1, proximaLlegada);
  } else {
    break;
  }
}

// ---------------------------------------------------------------------------
// Error simulado + corrección con deshacer (MiniReto 8)
// ---------------------------------------------------------------------------
console.log('\n=== Corrección de un error de la recepcionista ===');
const atencionErronea = {
  fecha: '09:30',
  motivo: 'Revisión adicional',
  veterinario: 'Dr. Patitas',
  costo: 30000,
};
editor.agregar('Max', atencionErronea);
console.log('Error registrado en Max.');
editor.deshacer();
console.log('Deshecho. Registrando en la mascota correcta (Simón)...');
editor.agregar('Simón', atencionErronea);
console.log('Corregido.\n');

// ---------------------------------------------------------------------------
// Reporte de la mañana
// ---------------------------------------------------------------------------
console.log('==============================================');
console.log('  PATITAS v0.2 — REPORTE DE ATENCIÓN (sábado)');
console.log('==============================================');
console.log('Mascota | Tipo      | Llegada | Atención | Espera | Motivo');
console.log('--------------------------------------------------------------');
atenciones.forEach((a) => {
  console.log(
    `${a.mascota.padEnd(7)} | ${a.tipo.padEnd(9)} | ${a.horaLlegada}  | ${a.horaAtencion}   | ${String(a.espera).padStart(3)} min | ${a.motivo}`
  );
});

const urgencias = atenciones.filter((a) => a.tipo === 'Urgencia');
const generales = atenciones.filter((a) => a.tipo === 'General');
const prom = (arr) =>
  arr.length === 0 ? 0 : arr.reduce((s, a) => s + a.espera, 0) / arr.length;

console.log('\n--- Promedios de espera ---');
console.log(`Urgencias: ${prom(urgencias).toFixed(2)} min (${urgencias.length} atenciones)`);
console.log(`Generales: ${prom(generales).toFixed(2)} min (${generales.length} atenciones)`);

// ---------------------------------------------------------------------------
// Historiales finales
// ---------------------------------------------------------------------------
console.log('\n==============================================');
console.log('  HISTORIALES ACTUALIZADOS');
console.log('==============================================');
registro.mascotas().forEach((mascota) => {
  const historial = registro.obtenerHistorial(mascota);
  console.log(`\n🐾 ${mascota}`);
  let total = 0;
  historial.recorrer((a) => {
    total += a.costo;
    console.log(`   ${a.fecha} | ${a.motivo} | $${a.costo.toLocaleString('es-CO')}`);
  });
  console.log(`   Atenciones: ${historial.obtenerTamanio()} | Total: $${total.toLocaleString('es-CO')}`);
});

// ---------------------------------------------------------------------------
// Validación: llamar al siguiente con la sala vacía (MiniReto 8)
// ---------------------------------------------------------------------------
console.log('\n=== Validación: llamar al siguiente con sala vacía ===');
const turnoVacio = recepcion.llamarSiguiente();
if (turnoVacio === null) {
  console.log('La sala está vacía. No hay pacientes por atender.');
} else {
  console.log('Atendido:', turnoVacio.mascota);
}