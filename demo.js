const {
  catalogo,
  listarCatalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require("./src/dominio/catalogo");
const Recepcion = require("./src/dominio/Recepcion");
const RegistroClinico = require("./src/dominio/RegistroClinico");
const Editor = require("./src/dominio/Editor");

function aMinutos(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function aHora(min) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function ejecutarDemo() {
  // 1. Catálogo de servicios con su jerarquía
  console.log("==============================================");
  console.log("  1. CATÁLOGO DE SERVICIOS Y JERARQUÍA");
  console.log("==============================================");
  listarCatalogo(catalogo);

  // 2. Simulación de la mañana con urgencias
  console.log("\n==============================================");
  console.log("  2. SIMULACIÓN DE LA MAÑANA (URGENCIAS + FIFO)");
  console.log("==============================================");
  const recepcion = new Recepcion();
  const registro = new RegistroClinico();
  const editor = new Editor(registro);

  const llegadas = [
    { hora: "08:00", mascota: "Toby",  tipo: "General",  motivo: "Control de vacunas",       veterinario: "Dra. Ríos", costo: 50000 },
    { hora: "08:05", mascota: "Max",   tipo: "General",  motivo: "Revisión de piel",         veterinario: "Dr. Gómez", costo: 60000 },
    { hora: "08:10", mascota: "Luna",  tipo: "Urgencia", motivo: "Intoxicación",             veterinario: "Dra. Ríos", costo: 200000 },
    { hora: "08:20", mascota: "Simón", tipo: "General",  motivo: "Corte de uñas",            veterinario: "Dr. Gómez", costo: 30000 },
    { hora: "08:25", mascota: "Kira",  tipo: "Urgencia", motivo: "Herida en pata",           veterinario: "Dra. Ríos", costo: 120000 },
    { hora: "08:40", mascota: "Nala",  tipo: "General",  motivo: "Desparasitación",          veterinario: "Dr. Gómez", costo: 45000 },
    { hora: "09:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", veterinario: "Dra. Ríos", costo: 180000 },
  ].map((t) => ({ ...t, minLlegada: aMinutos(t.hora) }));

  const DURACION = 20;
  let idx = 0;
  let reloj = llegadas[0].minLlegada;
  let consultorioLibreEn = 0;

  while (idx < llegadas.length || recepcion.hayPacientes()) {
    while (idx < llegadas.length && llegadas[idx].minLlegada <= reloj) {
      recepcion.registrarLlegada(llegadas[idx]);
      idx++;
    }

    if (reloj >= consultorioLibreEn && recepcion.hayPacientes()) {
      const turno = recepcion.llamarSiguiente();
      const inicioMin = reloj;
      const esperaMin = inicioMin - turno.minLlegada;
      consultorioLibreEn = inicioMin + DURACION;

      console.log(
        `[${aHora(inicioMin)}] ${turno.mascota} (${turno.tipo}) | Llegó ${turno.hora} | Espera: ${esperaMin} min | ${turno.motivo}`
      );

      editor.agregar(turno.mascota, {
        fecha: aHora(inicioMin),
        motivo: turno.motivo,
        veterinario: turno.veterinario,
        costo: turno.costo,
      });
      continue;
    }

    const proximaLlegada = idx < llegadas.length ? llegadas[idx].minLlegada : Infinity;
    if (consultorioLibreEn > reloj && proximaLlegada > reloj) {
      reloj = Math.min(consultorioLibreEn, proximaLlegada);
    } else if (consultorioLibreEn > reloj) {
      reloj = consultorioLibreEn;
    } else if (proximaLlegada !== Infinity) {
      reloj = proximaLlegada;
    } else {
      break;
    }
  }

  // 3. Corrección con deshacer y rehacer
  console.log("\n==============================================");
  console.log("  3. CORRECCIÓN CON DESHACER Y REHACER");
  console.log("==============================================");
  const atencionPrueba = {
    fecha: "10:25",
    motivo: "Control de seguimiento",
    veterinario: "Dra. Ríos",
    costo: 40000,
  };
  editor.agregar("Max", atencionPrueba);
  console.log("Registrada atención de prueba en Max.");
  editor.deshacer();
  console.log("Ejecutado editor.deshacer() -> se revirtió la inserción en Max.");
  editor.rehacer();
  console.log("Ejecutado editor.rehacer() -> se reaplicó en Max.");
  editor.deshacer();
  editor.agregar("Simón", atencionPrueba);
  console.log("Deshecho y asignado correctamente a Simón.");

  // 4. Historiales finales
  console.log("\n==============================================");
  console.log("  4. HISTORIALES CLÍNICOS FINALES");
  console.log("==============================================");
  for (const nombre of registro.mascotas()) {
    const historial = registro.obtenerHistorial(nombre);
    let total = 0;
    console.log(`\nMascota: ${nombre}`);
    historial.recorrer((at) => {
      total += at.costo;
      console.log(`  - ${at.fecha} | ${at.motivo} (${at.veterinario}) | $${at.costo.toLocaleString("es-CO")}`);
    });
    console.log(`  Total atenciones: ${historial.obtenerTamanio()} | Costo acumulado: $${total.toLocaleString("es-CO")}`);
  }

  // 5. Búsqueda de servicio, ruta y precio de paquete
  console.log("\n==============================================");
  console.log("  5. BÚSQUEDA DE SERVICIO, RUTA Y PAQUETE");
  console.log("==============================================");
  const objetivo = "Gata";
  const servicio = buscarServicio(catalogo, objetivo);
  const ruta = rutaDeServicio(catalogo, objetivo);
  const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
  const totalPaqueteCirugias = precioPaquete(cirugias);

  console.log("Servicio encontrado:", servicio);
  console.log("Ruta:", ruta ? ruta.join(" > ") : "No encontrado");
  console.log(
    `Precio paquete 'Cirugías' (10% desc. al final): $${totalPaqueteCirugias.toLocaleString("es-CO")}`
  );
}

ejecutarDemo();