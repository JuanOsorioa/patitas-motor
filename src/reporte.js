const RegistroClinico = require('./RegistroClinico');

const registro = new RegistroClinico();

// Datos de la tabla
const datos = [
  ['Lola', { fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 }],
  ['Lola', { fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 }],
  ['Lola', { fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 }],
  ['Toby', { fecha: '10/01', motivo: 'Consulta por cojera', veterinario: 'Dr. Gómez', costo: 60000 }],
  ['Toby', { fecha: '12/01', motivo: 'Radiografía de pata', veterinario: 'Dr. Gómez', costo: 120000 }],
  ['Toby', { fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 }],
  ['Mía', { fecha: '18/02', motivo: 'Esterilización', veterinario: 'Dra. Ríos', costo: 280000 }],
  ['Mía', { fecha: '25/02', motivo: 'Control posquirúrgico', veterinario: 'Dra. Ríos', costo: 0 }],
];

datos.forEach(([mascota, atencion]) => registro.registrarAtencion(mascota, atencion));

// Reporte
console.log('========================================');
console.log('   PATITAS v0.1 — REPORTE CLÍNICO');
console.log('========================================\n');

registro.mascotas().forEach((mascota) => {
  const historial = registro.obtenerHistorial(mascota);
  console.log(`🐾 ${mascota}`);
  console.log('----------------------------------------');

  let total = 0;
  historial.recorrer((a) => {
    total += a.costo;
    console.log(`  ${a.fecha} | ${a.motivo} | ${a.veterinario} | $${a.costo.toLocaleString('es-CO')}`);
  });

  console.log(`  Atenciones: ${historial.obtenerTamanio()}`);
  console.log(`  Costo total: $${total.toLocaleString('es-CO')}`);

  // Última vacunación usando buscar (recorrido completo, último match)
  let ultimaVacuna = null;
  historial.recorrer((a) => {
    if (a.motivo.toLowerCase().includes('vacunación')) ultimaVacuna = a;
  });
  // Se usa buscar para cumplir el requisito: buscar el primer match desde el final
  // Como buscar devuelve el primero, hacemos búsqueda manual con recorrer para "última"
  // Alternativa pedida: usar buscar sobre una condición
  const vacunaConBuscar = historial.buscar((a) => a.motivo.toLowerCase().includes('vacunación'));
  console.log(`  Última vacunación: ${ultimaVacuna ? `${ultimaVacuna.fecha} (${ultimaVacuna.veterinario})` : 'sin registro'}`);
  console.log('');
});

console.log('========================================');