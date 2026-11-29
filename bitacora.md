
---

## `bitacora.md`

```markdown
# 📓 Bitácora — Patitas Motor

## MiniReto 1 — Nodos manuales

### Diagrama de nodos y flechas

cabeza
│
▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ 02/02 │ │ 15/03 │ │ 20/05 │
│ Vacunación │───▶│ Control peso │───▶│ Limpieza │───▶ null
│ Dra. Ríos │ │ Dr. Gómez │ │ Dra. Ríos │
│ $85.000 │ │ $40.000 │ │ $150.000 │
└──────────────┘ └──────────────┘ └──────────────┘
nodo1 nodo2 nodo3


### Enlace perdido

Si asignamos `nodo1.siguiente = null`:

cabeza
│
▼
┌──────────────┐
│ 02/02 ... │───▶ null
└──────────────┘

nodo2 ──▶ nodo3 ──▶ null (inalcanzables)


**¿Qué ocurre?** El recorrido con `while (actual !== null)` solo imprime la primera atención y el costo total queda en $85.000. Los nodos 2 y 3 siguen existiendo en memoria, pero ya no hay camino desde `cabeza` hacia ellos: quedan **inalcanzables** (memory leak lógico). Por eso en una lista enlazada **perder un enlace rompe la cadena**: no hay índices ni arreglo que permitan saltar; solo existe el camino de punteros.

---

## MiniReto 2 — Lista enlazada con cabeza y cola

### Dibujos previos (referencias que cambian)

**Agregar al final — lista vacía:**

antes: cabeza=null cola=null tamanio=0
después:cabeza=nuevo cola=nuevo tamanio=1
cabeza ──▶ [nuevo] ◀── cola


**Agregar al final — un nodo:**

antes: cabeza ──▶ [A] ◀── cola
después:cabeza ──▶ [A] ──▶ [B] ◀── cola
(solo cambia cola.siguiente y cola)


**Agregar al final — varios nodos:**

antes: cabeza ──▶ [A] ──▶ [B] ◀── cola
después:cabeza ──▶ [A] ──▶ [B] ──▶ [C] ◀── cola


**Agregar al inicio — lista vacía:**

antes: cabeza=null cola=null
después:cabeza=nuevo cola=nuevo
cabeza ──▶ [nuevo] ◀── cola


**Agregar al inicio — un nodo:**

antes: cabeza ──▶ [A] ◀── cola
después:cabeza ──▶ [B] ──▶ [A] ◀── cola
(cola no cambia; cambia cabeza y B.siguiente)


**Agregar al inicio — varios nodos:**

antes: cabeza ──▶ [A] ──▶ [B] ◀── cola
después:cabeza ──▶ [C] ──▶ [A] ──▶ [B] ◀── cola


### Complejidades

| Método | Complejidad | Motivo |
|---|---|---|
| `agregarAlInicio` | **O(1)** | Solo cambia `cabeza` y un puntero. |
| `agregarAlFinal` | **O(1)** | Usa `cola`, no recorre. |
| `recorrer` | **O(n)** | Visita todos los nodos. |
| `aArreglo` | **O(n)** | Recorre y copia. |
| `estaVacia` | **O(1)** | Compara `cabeza === null`. |
| `obtenerTamanio` | **O(1)** | Devuelve `tamanio`. |

---

## MiniReto 3 — Búsqueda, inserción y eliminación

### Casos de eliminación

**Eliminar la cabeza:**

antes: cabeza ──▶ [A] ──▶ [B] ──▶ [C] ◀── cola
después:cabeza ──▶ [B] ──▶ [C] ◀── cola
(cabeza = cabeza.siguiente; tamanio--)


**Eliminar un nodo intermedio:**

antes: cabeza ──▶ [A] ──▶ [B] ──▶ [C] ◀── cola
después:cabeza ──▶ [A] ──▶ [C] ◀── cola
(A.siguiente = B.siguiente; B queda inalcanzable)


**Eliminar la cola:**

antes: cabeza ──▶ [A] ──▶ [B] ──▶ [C] ◀── cola
después:cabeza ──▶ [A] ──▶ [B] ◀── cola
cola = anterior (B); B.siguiente = null


> ⚠️ **¿Por qué eliminar la cola requiere recorrer?**
> En una lista **simplemente enlazada** cada nodo solo conoce a su siguiente, no a su anterior. Para actualizar `cola` al nodo previo, hay que encontrar el penúltimo nodo recorriendo desde `cabeza` con un puntero `anterior`. Con lista doblemente enlazada sería O(1).

### Complejidades MiniReto 3

| Método | Complejidad | Motivo |
|---|---|---|
| `buscar` | **O(n)** | Recorre hasta encontrar o llegar al final. |
| `insertarDespuesDe` | **O(n)** | Debe localizar el nodo por condición. |
| `eliminar` | **O(n)** | Localiza el nodo y su anterior. Caso cola: O(n) por lo anterior. |

---

## MiniReto 4 — Lista enlazada vs. Arreglo

| Operación | Lista enlazada | Arreglo |
|---|---|---|
| Agregar al final | **O(1)** (con `cola`) | O(1) amortizado (push) |
| Agregar al inicio | **O(1)** | **O(n)** (reindexar) |
| Acceder a la atención k | **O(n)** | **O(1)** |
| Buscar | **O(n)** | **O(n)** (lineal) / O(log n) si ordenado |
| Eliminar la primera | **O(1)** | **O(n)** (desplazar) |

**Conclusión:** la lista enlazada gana en inserciones/eliminaciones en los extremos; el arreglo gana en acceso aleatorio por índice. Para un historial clínico que crece al final y se digitaliza al inicio, la lista enlazada es la estructura adecuada.

---

## Historial de commits

1. `MiniReto 1: clase Nodo, enlace manual y recorrido con while`
2. `MiniReto 2: ListaEnlazada con cabeza, cola y tamanio (inserción O(1))`
3. `MiniReto 3: búsqueda, inserción intermedia y eliminación con casos borde`
4. `v0.1: RegistroClinico, reporte de historiales y tabla comparativa`