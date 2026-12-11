# 🐾 Patitas Motor v1.0

Motor clínico en JavaScript (Node.js) para la clínica veterinaria **Patitas**. Integra recepción con prioridad de urgencias, historiales clínicos por mascota, editor con deshacer/rehacer y catálogo jerárquico de servicios.

## 📁 Estructura del proyecto

- `demo.js`: demostración integral de cinco secciones (catálogo, simulación de la mañana, deshacer/rehacer, historiales finales y búsqueda/ruta/paquete).
- `pruebas/todo.js`: suite de pruebas automatizadas con verificación de casos normales y casos borde (`OK` / `FALLA`).
- `bitacora.md`: registro técnico de diseño, diagramas, trazas, benchmarks y decisiones de arquitectura.
- `src/estructuras/`:
  - `Nodo.js`: nodo básico con `dato` y referencia `siguiente`.
  - `ListaEnlazada.js`: lista simplemente enlazada con `cabeza`, `cola` y `tamanio`, más operaciones recursivas.
  - `Cola.js`: estructura FIFO basada en nodos con `frente` y `final`.
  - `Pila.js`: estructura LIFO en tiempo constante (`O(1)`).
- `src/dominio/`:
  - `RegistroClinico.js`: asocia cada mascota con su historial (`ListaEnlazada`).
  - `Recepcion.js`: gestiona colas separadas de `urgencias` y `generales`.
  - `Editor.js`: coordina cambios sobre `RegistroClinico` con pilas de `deshacer` y `rehacer`.
  - `catalogo.js`: jerarquía de categorías y subcategorías de servicios con funciones recursivas.

## 🚀 Cómo ejecutar

Requisitos: **Node.js** instalado.

```bash
# Clonar y entrar al repositorio
git clone <url-del-repositorio> patitas-motor
cd patitas-motor

# Ejecutar demostración completa (v1.0)
node demo.js

# Ejecutar pruebas automatizadas
node pruebas/todo.js