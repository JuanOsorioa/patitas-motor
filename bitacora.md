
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

---

## MiniReto 5 — Cola FIFO con nodos

### Estado de la cola: encolar Lola, Toby, Mía y desencolar una vez

**Después de encolar Lola, Toby, Mía:**

frente final
│ │
▼ ▼
┌────────┐ ┌────────┐ ┌────────┐
│ Lola │──▶│ Toby │──▶│ Mía │──▶ null
└────────┘ └────────┘ └────────┘


**Después de desencolar una vez (sale Lola):**

frente final
│ │
▼ ▼
┌────────┐ ┌────────┐
│ Toby │──▶│ Mía │──▶ null
└────────┘ └────────┘


### Complejidades

| Operación | Cola con nodos | Array push/shift |
|---|---|---|
| `encolar` / `push` | **O(1)** | **O(1)** amortizado |
| `desencolar` / `shift` | **O(1)** | **O(n)** |
| `verFrente` | **O(1)** | **O(1)** (`arr[0]`) |
| `estaVacia` | **O(1)** | **O(1)** |
| `tamanio` | **O(1)** | **O(1)** |

### Medición con 100.000 turnos (ejecutar `node pruebas/cola.js`)

Resultados típicos en Node 18 / 20:

Cola nodos: encolar 100k ~15–30 ms
Cola nodos: desencolar 100k ~5–15 ms
Array: push 100k ~10–20 ms
Array: shift 100k ~1500–3000 ms


**Explicación:** cada `shift()` mueve **todos** los elementos una posición a la izquierda para mantener el arreglo compacto, por lo que hacer N shifts es O(N²) en total. La cola con nodos solo actualiza dos punteros (`frente` y `final`), por lo que N desencolados son O(N).

---

## MiniReto 6 — Urgencias primero

### Cálculo manual de la mañana del sábado

Reglas: urgencias antes que generales, FIFO dentro de cada tipo, 20 min por atención, un solo consultorio.

Turnos en orden de llegada:
| Hora | Mascota | Tipo |
|---|---|---|
| 8:00 | Toby | General |
| 8:05 | Max | General |
| 8:10 | Luna | Urgencia |
| 8:20 | Simón | General |
| 8:25 | Kira | Urgencia |
| 8:40 | Nala | General |
| 9:00 | Rocky | Urgencia |

**Traza manual:**

| # | Consultorio | Atiende | Llegó | Espera |
|---|---|---|---|---|
| 1 | 8:00–8:20 | **Toby** (General) | 8:00 | 0 |
| 2 | 8:20–8:40 | **Luna** (Urgencia; llegó 8:10) | 8:10 | 10 |
| 3 | 8:40–9:00 | **Kira** (Urgencia; llegó 8:25) | 8:25 | 15 |
| 4 | 9:00–9:20 | **Rocky** (Urgencia; llegó 9:00) | 9:00 | 0 |
| 5 | 9:20–9:40 | **Max** (General; llegó 8:05) | 8:05 | 75 |
| 6 | 9:40–10:00 | **Simón** (General; llegó 8:20) | 8:20 | 80 |
| 7 | 10:00–10:20 | **Nala** (General; llegó 8:40) | 8:40 | 80 |

**Promedios:**
- Urgencias: (10 + 15 + 0) / 3 = **8.33 min**
- Generales: (0 + 75 + 80 + 80) / 4 = **58.75 min**

> **Nota de corrección detectada:** en la primera corrida del programa se usó `reloj++` cuando el consultorio ya estaba ocupado, lo que hacía que las urgencias que llegaban durante una consulta no se atendieran hasta que el reloj alcanzara el fin de esa consulta. **Síntoma:** atenciones con esperas negativas o adelantadas. **Hipótesis:** el avance del reloj no consideraba el fin de la atención. **Corrección:** al ocupar el consultorio, `reloj = consultorioLibreEn` (salto directo al fin de la consulta) y `consultorioLibreEn` se fija como `reloj + 20`. Tras la corrección, el orden y las esperas coinciden con la traza manual.

---

## MiniReto 7 — Pila y editor con deshacer/rehacer

### Decisión: Pila con nodos (no con arreglo)

Se implementa con `Nodo` por coherencia con el resto del motor, todas las operaciones son O(1) estrictas y evita el costo de redimensionamiento de arrays de V8 (que, aunque amortizado O(1), produce pausas).

### Traza de las dos pilas (secuencia de 8 pasos)

Acciones: **agregar A**, **agregar B**, **eliminar A**, **deshacer**, **deshacer**, **rehacer**, **agregar C**, **rehacer**.

Estado inicial: `deshacer=[]`, `rehacer=[]`, historial=[].

| # | Acción | deshacer (tope→) | rehacer (tope→) | Historial |
|---|---|---|---|---|
| 0 | — | [] | [] | [] |
| 1 | agregar A | [agregarA] | [] | [A] |
| 2 | agregar B | [agregarB, agregarA] | [] | [A, B] |
| 3 | eliminar A | [eliminarA, agregarB, agregarA] | [] | [B] |
| 4 | deshacer | [agregarB, agregarA] | [eliminarA] | [A, B] |
| 5 | deshacer | [agregarA] | [agregarB, eliminarA] | [A] |
| 6 | rehacer | [agregarB, agregarA] | [eliminarA] | [A, B] |
| 7 | agregar C | [agregarC, agregarB, agregarA] | **[]** (vaciada) | [A, B, C] |
| 8 | rehacer | [agregarC, agregarB, agregarA] | [] | [A, B, C] (**sin cambios**) |

**Verificación:** el último `rehacer` no hace nada porque la pila de rehacer se vació en el paso 7 al ejecutar una acción nueva. ✅

### Complejidades

| Operación | Pila | Editor (deshacer/rehacer) |
|---|---|---|
| `apilar` / `desapilar` / `verTope` / `estaVacia` / `tamanio` | **O(1)** | — |
| `agregar` / `eliminar` | — | **O(n)** (por `ListaEnlazada.eliminar`) |
| `deshacer` / `rehacer` | — | **O(n)** en el peor caso |

---

## MiniReto 8 — Integración v0.2

### Tabla de estructuras del motor

| Estructura | Principio | Uso en Patitas | Operaciones principales | Complejidad |
|---|---|---|---|---|
| **Nodo** | — | Unidad básica de todas las cadenas | constructor | O(1) |
| **ListaEnlazada** | Secuencial | Historial clínico por mascota | agregarAlInicio/Final | O(1) |
| | | | recorrer / buscar / eliminar | O(n) |
| **Cola** | FIFO | Sala de espera de la recepción (generales + urgencias) | encolar / desencolar | O(1) |
| **Pila** | LIFO | Historial de acciones para deshacer/rehacer | apilar / desapilar | O(1) |
| **RegistroClinico** | Índice | Mapa mascota → historial | registrarAtencion / obtenerHistorial | O(1) |
| **Recepcion** | Prioridad | Dos colas: urgencias antes que generales | registrarLlegada / llamarSiguiente | O(1) |
| **Editor** | Reversible | Corregir acciones sobre el registro | agregar / eliminar / deshacer / rehacer | O(n) |

### Casos borde validados

- `desencolar()` sobre cola vacía → devuelve `null`, `frente` y `final` quedan `null`. 
- `desapilar()` / `deshacer()` / `rehacer()` con pila vacía → devuelven `null`, sin errores. 
- `llamarSiguiente()` con la sala vacía → devuelve `null` y el sistema muestra "La sala está vacía…". 
- Ninguna mascota es atendida antes de su hora de llegada. 
- Ninguna general se atiende mientras haya una urgencia esperando. 
- Dentro de cada tipo se respeta FIFO.

## MiniReto 9 — El catálogo anidado (Recursión)

### Diseño de funciones recursivas

#### 1. `contarServicios(categoria)`
- **Caso base:** Si `categoria.subcategorias` está vacía (`[]`), el bucle `for...of` no se ejecuta y la recursión se detiene (caso base implícito), devolviendo únicamente la cantidad de servicios propios de esa categoría.
- **Reducción:** Cada llamada recursiva `contarServicios(sub)` se ejecuta sobre una subcategoría descendiente, reduciendo la distancia hasta las hojas del árbol.
- **Combinación:** Se suman los servicios propios (`categoria.servicios.length`) con el retorno acumulado de cada subcategoría (`total += contarServicios(sub)`).

#### 2. `listarCatalogo(categoria, nivel)`
- **Caso base:** Una categoría sin `subcategorias` imprime su nombre y sus `servicios` en el `nivel` actual y termina sin hacer más llamadas hijas.
- **Reducción:** Cada subcategoría se recorre con `nivel + 1`, avanzando un nivel más profundo en la jerarquía.
- **Combinación:** La salida se construye de forma descendente (preorden): primero se imprime la categoría, luego sus servicios directos y finalmente los bloques impresos de cada subcategoría.

#### 3. `profundidad(categoria)`
- **Caso base:** Si `categoria.subcategorias` está vacía, devuelve `1` (la categoría actual cuenta como un nivel).
- **Reducción:** Se evalúa `profundidad(sub)` para cada subcategoría hija, reduciendo el problema a subárboles de menor altura.
- **Combinación:** Se toma el máximo entre las profundidades de todas las subcategorías y se le suma `1` (`1 + maxSub`) para incluir el nivel de la categoría actual.

---

### Traza de la pila de llamadas: `contarServicios(cirugias)`

Tomando la categoría `"Cirugías"` (`servicios: []`, subcategorías: `"Esterilización"` con 2 servicios y `"Limpieza dental"` con 1 servicio):

1. Entra `contarServicios(Cirugías)` -> `total = 0`. Llama a `contarServicios(Esterilización)`.
2. Entra `contarServicios(Esterilización)` -> `total = 2` (`Gata`, `Perra`). `subcategorias` vacío -> retorna `2`.
3. Vuelve a `contarServicios(Cirugías)` -> `total = 0 + 2 = 2`. Llama a `contarServicios(Limpieza dental)`.
4. Entra `contarServicios(Limpieza dental)` -> `total = 1` (`Con anestesia`). `subcategorias` vacío -> retorna `1`.
5. Vuelve a `contarServicios(Cirugías)` -> `total = 2 + 1 = 3`.
6. `contarServicios(Cirugías)` retorna `3`.

---

## MiniReto 10 — Búsquedas, rutas y paquetes

### Funciones implementadas en `src/catalogo.js`

- **`buscarServicio(categoria, nombre)`:** Busca recursivamente por nombre y aplica retorno temprano en cuanto encuentra una coincidencia, devolviendo el objeto `{ nombre, precio }` o `null` si no existe.
- **`rutaDeServicio(categoria, nombre)`:** Construye el camino desde la categoría raíz hasta el servicio solicitado (por ejemplo, `["Patitas", "Cirugías", "Esterilización", "Gata"]`) o devuelve `null` si no está en el catálogo.
- **`precioPaquete(categoria)`:** Separa la suma recursiva de precios (`sumarPreciosRecursivo`) de la aplicación del descuento (`10 %` una sola vez al final, multiplicando por `0.9`).
- **`serviciosEnRango(categoria, min, max)`:** Recorre toda la jerarquía y devuelve los servicios cuyo precio cumple `min <= precio <= max`.

### Verificación de casos de prueba

- **Primer nivel (`"Rabia"`):** `buscarServicio` devuelve `{ nombre: "Rabia", precio: 45000 }` y `rutaDeServicio` devuelve `["Patitas", "Vacunas", "Rabia"]`.
- **Nivel profundo (`"Gata"`):** `buscarServicio` devuelve `{ nombre: "Gata", precio: 280000 }` y `rutaDeServicio` devuelve `["Patitas", "Cirugías", "Esterilización", "Gata"]`.
- **Inexistente (`"Peluquería"`):** `buscarServicio` y `rutaDeServicio` devuelven `null`.
- **Paquete `"Cirugías"`:** Suma de servicios `$280.000 + $350.000 + $150.000 = $780.000`; con `10 %` de descuento aplicado al final: **`$702.000`**.
- **Rango `$80.000` a `$150.000`:** Devuelve los 5 servicios que caen dentro del rango (`Consulta a domicilio`, `Dermatología`, `Cardiología`, `Con anestesia` y `Triple felina`).

---

### Error común: aplicar el descuento en cada llamada recursiva

Aplicar el `10 %` de descuento (`* 0.9`) en cada nivel o llamada recursiva en lugar de hacerlo una sola vez al final hace que el descuento se **componga** y reduzca más de lo debido el precio final.

#### Ejemplo numérico sobre `"Cirugías"`
- **Servicios:** `Gata` (`$280.000`) + `Perra` (`$350.000`) + `Con anestesia` (`$150.000`) = **`$780.000`** sin descuento.
- **Resultado correcto (`precioPaquete`):** `$780.000 × 0,9 = $702.000` (descuento total de `$78.000`, es decir, `10 %`).

#### ¿Qué pasaría si se aplica `* 0.9` en cada nivel?
1. Subcategoría `"Esterilización"` (`$280.000 + $350.000 = $630.000`): con `× 0,9` queda en `$567.000`.
2. Subcategoría `"Limpieza dental"` (`$150.000`): con `× 0,9` queda en `$135.000`.
3. Suma en `"Cirugías"`: `$567.000 + $135.000 = $702.000`. Si además se vuelve a aplicar `× 0,9` al nivel del paquete de `"Cirugías"`, el total bajaría a **`$631.800`** (un descuento acumulado de `$148.200`, equivalente al `19 %` y no al `10 %`).

Separar la suma recursiva del descuento final evita aplicar el descuento más de una vez.

---

## MiniReto 11 — El historial, de forma recursiva

### ¿Por qué `imprimirAlReves()` funciona sin arreglos ni pilas explícitas?
Cada llamada a `imprimirDesde(nodo.siguiente)` apila un marco en la **pila de llamadas** (`call stack`) del motor JavaScript antes de ejecutar `console.log(nodo.dato)`. Al llegar al final (`nodo === null`), las llamadas empiezan a desapilarse en orden **LIFO** (último en entrar, primero en salir), imprimiendo primero el último nodo y retrocediendo hasta `this.cabeza`.

### Prueba con 100.000 nodos y desbordamiento de pila (`RangeError`)
Al ejecutar `tamanioRecursivo()` sobre una `ListaEnlazada` con `100.000` nodos, el programa falla con:

`RangeError: Maximum call stack size exceeded`

- **Causa:** Cada llamada recursiva reserva un nuevo marco en la pila de llamadas hasta que el nodo es `null`. Con `100.000` nodos se necesitan `100.000` marcos encadenados, superando el tamaño máximo de la pila de llamadas en memoria.
- **Complejidad espacial:** La recursión consume espacio de pila proporcional al número de nodos (`O(n)`), a diferencia de un bucle iterativo que usa espacio constante (`O(1)`).

### Tabla comparativa: iterativo vs. recursivo en `ListaEnlazada`

| Operación | Tiempo (Iterativo) | Memoria (Iterativo) | Tiempo (Recursivo) | Memoria (Recursivo) |
|---|---|---|---|---|
| Tamaño (`obtenerTamanio` / `tamanioRecursivo`) | `O(1)` | `O(1)` | `O(n)` | `O(n)` (pila) |
| Costo total (`recorrer` + acumulador / `costoTotalRecursivo`) | `O(n)` | `O(1)` | `O(n)` | `O(n)` (pila) |
| Buscar (`buscar` / `buscarRecursivo`) | `O(n)` | `O(1)` | `O(n)` | `O(n)` (pila) |
| Imprimir al revés (`imprimirAlReves`) | `O(n)` si usa pila explícita | `O(n)` con pila auxiliar | `O(n)` | `O(n)` (pila de llamadas) |

### Decisión oficial en el motor Patitas

- **Tamaño (`obtenerTamanio`):** Se mantiene la versión iterativa/propiedad `tamanio` (`O(1)` en tiempo y `O(1)` en espacio), mucho más rápida y segura que recorrer `n` nodos en la pila.
- **Costo total y búsqueda (`recorrer` / `buscar`):** Se mantienen las versiones iterativas porque hacen el mismo trabajo asintótico `O(n)` en tiempo pero con memoria `O(1)`, evitando el riesgo de `RangeError` en historiales extensos.
- **Imprimir al revés (`imprimirAlReves`):** Útil como recorrido inverso puntual en historiales de tamaño moderado, pero en producción para historiales largos conviene evaluar enfoques iterativos con pila explícita o estructura adicional si se necesita acotar el uso de la pila de llamadas.

---

### 5. Sección de cierre para `bitacora.md` — MiniReto 12

```markdown
---

## MiniReto 12 — Patitas v1.0: Lanzamiento y cierre de bitácora

### Resumen de construcción por MiniReto y selección de estructuras

1. **MiniReto 1 (La consulta cero):** Se creó `Nodo` (`dato`, `siguiente`) y se comprobó el recorrido con `while` y el efecto de perder un enlace (`nodo1.siguiente = null`).
2. **MiniReto 2 (El historial clínico como lista):** Se implementó `ListaEnlazada` con `cabeza`, `cola` y `tamanio`, logrando inserción al inicio y al final en `O(1)`.
3. **MiniReto 3 (Corregir el historial):** Se añadieron `buscar`, `insertarDespuesDe` y `eliminar`, documentando los casos borde (cabeza, cola, intermedio, lista vacía) y por qué eliminar la cola en lista simple requiere recorrer.
4. **MiniReto 4 (Patitas v0.1):** Se integraron los historiales en `RegistroClinico`, se generó el reporte de atenciones y se comparó `ListaEnlazada` frente a arreglos.
5. **MiniReto 5 (La sala de espera):** Se construyó `Cola` FIFO sobre `Nodo` con `encolar` y `desencolar` en `O(1)`, comprobando frente a `Array.prototype.shift` (`O(n)`).
6. **MiniReto 6 (Urgencias primero):** Se implementó `Recepcion` con dos colas (`urgencias` y `generales`) y simulación por tiempo, contrastando la traza manual con el código.
7. **MiniReto 7 (Deshacer y rehacer):** Se creó `Pila` LIFO y `Editor` con dos pilas para revertir y reaplicar acciones, limpiando `rehacer` al registrar una acción nueva.
8. **MiniReto 8 (Patitas v0.2):** Se unió la simulación de la mañana con `Editor` para registrar atenciones, corregir errores con `deshacer()` y validar sala vacía.
9. **MiniReto 9 (El catálogo anidado):** Se implementaron `contarServicios`, `listarCatalogo` y `profundidad` recursivamente sobre categorías y subcategorías.
10. **MiniReto 10 (Rutas y paquetes):** Se agregaron `buscarServicio`, `rutaDeServicio`, `precioPaquete` (descuento del 10 % aplicado una sola vez al final) y `serviciosEnRango`.
11. **MiniReto 11 (El historial recursivo):** Se añadieron operaciones recursivas en `ListaEnlazada`, se documentó el `RangeError` con `100.000` nodos y se definió mantener las versiones iterativas como oficiales para evitar desbordar la pila.
12. **MiniReto 12 (Patitas v1.0):** Se reorganizó `src/` en `estructuras/` y `dominio/`, se creó `demo.js` y `pruebas/todo.js`, y se actualizó `README.md` y esta bitácora para el lanzamiento `v1.0`.

### ¿Por qué cada estructura para cada problema?
- **Lista enlazada (`ListaEnlazada`):** Ideal para historiales que crecen al final o reciben registros antiguos al inicio en `O(1)` sin reindexar arreglos.
- **Cola (`Cola`):** Refleja el orden de llegada (`FIFO`) en recepción; con punteros `frente` y `final` evita el costo `O(n)` de `shift()` en arreglos.
- **Dos colas (`Recepcion`):** Permite separar prioridades (`urgencias` antes que `generales`) manteniendo orden `FIFO` dentro de cada grupo.
- **Pila (`Pila`):** Modela naturalmente el comportamiento `LIFO` de `deshacer` y `rehacer`, donde siempre se revierte o reaplica la última acción registrada.
- **Recursión sobre árbol jerárquico (`catalogo`):** Permite navegar categorías anidadas de profundidad variable sin escribir bucles anidados fijos.