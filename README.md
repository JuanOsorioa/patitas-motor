# 🐾 Patitas Motor v0.2

Motor de historiales clínicos y recepción para la clínica veterinaria **Patitas** (Envigado).
Construido **desde cero** con estructuras propias: nodos, lista enlazada, cola (FIFO), pila (LIFO), índice de historiales y editor con deshacer/rehacer.

## 🚀 Cómo ejecutar

Requisitos: Node.js instalado.

```bash
# MiniReto 1 — nodos manuales
node pruebas/nodos.js

# MiniRetos 2 y 3 — lista enlazada y sus casos borde
node pruebas/lista.js

# MiniReto 5 — cola FIFO + benchmark vs array
node pruebas/cola.js

# MiniRetos 6 y 8 — simulación de la mañana del sábado
node src/simulacion.js

# MiniReto 4 — reporte de historiales (v0.1)
node src/reporte.js