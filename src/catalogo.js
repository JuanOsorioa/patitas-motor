const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 },
          ],
          subcategorias: [
            {
              nombre: "Oftalmología",
              servicios: [
                { nombre: "Examen de fondo de ojo", precio: 95000 },
              ],
              subcategorias: [],
            },
          ],
        },
      ],
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: "Limpieza dental",
          servicios: [
            { nombre: "Con anestesia", precio: 150000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

// ===========================================================================
// MiniReto 9: Recorrido recursivo, conteo, jerarquía y profundidad
// ===========================================================================

// 1. Contar servicios en la categoría y en todas sus subcategorías
function contarServicios(categoria) {
  let total = Array.isArray(categoria.servicios) ? categoria.servicios.length : 0;

  for (const sub of categoria.subcategorias || []) {
    total += contarServicios(sub);
  }

  return total;
}

// 2. Listar jerarquía completa con sangría según el nivel
function listarCatalogo(categoria, nivel = 0) {
  const sangria = "  ".repeat(nivel);
  console.log(`${sangria}[${categoria.nombre}]`);

  for (const servicio of categoria.servicios || []) {
    console.log(`${sangria}  - ${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`);
  }

  for (const sub of categoria.subcategorias || []) {
    listarCatalogo(sub, nivel + 1);
  }
}

// 3. Calcular profundidad máxima (niveles de categorías)
function profundidad(categoria) {
  if (!categoria.subcategorias || categoria.subcategorias.length === 0) {
    return 1;
  }

  let maxSub = 0;
  for (const sub of categoria.subcategorias) {
    const profSub = profundidad(sub);
    if (profSub > maxSub) {
      maxSub = profSub;
    }
  }

  return 1 + maxSub;
}

// ===========================================================================
// MiniReto 10: Búsquedas, rutas, paquetes con descuento y filtro por rango
// ===========================================================================

// 4. Buscar servicio por nombre con retorno temprano
function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios || []) {
    if (servicio.nombre === nombre) {
      return servicio;
    }
  }

  for (const sub of categoria.subcategorias || []) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado;
    }
  }

  return null;
}

// 5. Devolver la ruta completa hasta un servicio (o null si no existe)
function rutaDeServicio(categoria, nombre) {
  function buscarRuta(actual, rutaAcumulada) {
    const rutaConActual = [...rutaAcumulada, actual.nombre];

    for (const servicio of actual.servicios || []) {
      if (servicio.nombre === nombre) {
        return [...rutaConActual, servicio.nombre];
      }
    }

    for (const sub of actual.subcategorias || []) {
      const encontrada = buscarRuta(sub, rutaConActual);
      if (encontrada !== null) {
        return encontrada;
      }
    }

    return null;
  }

  return buscarRuta(categoria, []);
}

// 6. Sumar recursivamente todos los precios de una categoría y aplicar 10 % al final
function sumarPreciosRecursivo(categoria) {
  let subtotal = 0;

  for (const servicio of categoria.servicios || []) {
    subtotal += servicio.precio;
  }

  for (const sub of categoria.subcategorias || []) {
    subtotal += sumarPreciosRecursivo(sub);
  }

  return subtotal;
}

function precioPaquete(categoria) {
  const totalBruto = sumarPreciosRecursivo(categoria);
  return totalBruto * 0.9;
}

// 7. Devolver todos los servicios cuyo precio esté entre min y max (inclusive)
function serviciosEnRango(categoria, min, max) {
  const resultados = [];

  function recolectar(actual) {
    for (const servicio of actual.servicios || []) {
      if (servicio.precio >= min && servicio.precio <= max) {
        resultados.push(servicio);
      }
    }

    for (const sub of actual.subcategorias || []) {
      recolectar(sub);
    }
  }

  recolectar(categoria);
  return resultados;
}

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  sumarPreciosRecursivo,
  precioPaquete,
  serviciosEnRango,
};

// Ejecución directa para verificar resultados
if (require.main === module) {
  console.log("=== MiniReto 9 ===");
  console.log("Total servicios en catálogo:", contarServicios(catalogo));
  console.log("Profundidad del catálogo:", profundidad(catalogo));
  console.log("\n--- Jerarquía del catálogo ---");
  listarCatalogo(catalogo);

  console.log("\n=== MiniReto 10 ===");
  console.log("Buscar 'Rabia' (nivel 1):", buscarServicio(catalogo, "Rabia"));
  console.log("Ruta 'Rabia':", rutaDeServicio(catalogo, "Rabia"));

  console.log("Buscar 'Gata' (profundo):", buscarServicio(catalogo, "Gata"));
  console.log("Ruta 'Gata':", rutaDeServicio(catalogo, "Gata"));

  console.log("Buscar 'Peluquería' (no existe):", buscarServicio(catalogo, "Peluquería"));
  console.log("Ruta 'Peluquería':", rutaDeServicio(catalogo, "Peluquería"));

  const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
  console.log("Precio paquete 'Cirugías' (10% desc. al final):", precioPaquete(cirugias));

  console.log("Servicios entre $80.000 y $150.000:", serviciosEnRango(catalogo, 80000, 150000));
}