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

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
};

// Ejecución directa para verificar resultados
if (require.main === module) {
  console.log("Total servicios en catálogo:", contarServicios(catalogo)); // 10 con Oftalmología (9 sin ella)
  console.log("Profundidad del catálogo:", profundidad(catalogo)); // 4 con Oftalmología (3 sin ella)
  console.log("\n--- Jerarquía del catálogo ---");
  listarCatalogo(catalogo);
}