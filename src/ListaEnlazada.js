const Nodo = require('./Nodo');

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  // O(1)
  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);
    if (this.cabeza === null) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }
    this.tamanio++;
  }

  // O(1)
  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);
    if (this.cola === null) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }
    this.tamanio++;
  }

  // O(n)
  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  // O(n)
  aArreglo() {
    const resultado = [];
    this.recorrer((dato) => resultado.push(dato));
    return resultado;
  }

  // O(1)
  estaVacia() {
    return this.cabeza === null;
  }

  // O(1)
  obtenerTamanio() {
    return this.tamanio;
  }

  // O(n) — devuelve el primer dato que cumple la condición o null
  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) return actual.dato;
      actual = actual.siguiente;
    }
    return null;
  }

  // O(n) — inserta después del primer nodo que cumpla la condición
  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;
        if (actual === this.cola) this.cola = nuevo;
        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  // O(n) — elimina el primer nodo que cumpla la condición y devuelve el dato
  eliminar(condicion) {
    if (this.cabeza === null) return null;

    // Caso: eliminar la cabeza
    if (condicion(this.cabeza.dato)) {
      const dato = this.cabeza.dato;
      this.cabeza = this.cabeza.siguiente;
      if (this.cabeza === null) this.cola = null;
      this.tamanio--;
      return dato;
    }

    let anterior = this.cabeza;
    let actual = this.cabeza.siguiente;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        anterior.siguiente = actual.siguiente;
        if (actual === this.cola) this.cola = anterior;
        this.tamanio--;
        return actual.dato;
      }
      anterior = actual;
      actual = actual.siguiente;
    }
    return null;
  }

  // =========================================================================
  // MiniReto 11 — Operaciones recursivas
  // =========================================================================

  // Tiempo O(n) | Espacio en pila O(n)
  tamanioRecursivo() {
    function contar(nodo) {
      if (nodo === null) return 0;
      return 1 + contar(nodo.siguiente);
    }

    return contar(this.cabeza);
  }

  // Tiempo O(n) | Espacio en pila O(n)
  costoTotalRecursivo() {
    function sumar(nodo) {
      if (nodo === null) return 0;
      const costoActual = typeof nodo.dato?.costo === 'number' ? nodo.dato.costo : 0;
      return costoActual + sumar(nodo.siguiente);
    }

    return sumar(this.cabeza);
  }

  // Tiempo O(n) | Espacio en pila O(n)
  buscarRecursivo(condicion) {
    function buscarNodo(nodo) {
      if (nodo === null) return null;
      if (condicion(nodo.dato)) return nodo.dato;
      return buscarNodo(nodo.siguiente);
    }

    return buscarNodo(this.cabeza);
  }

  // Tiempo O(n) | Espacio en pila O(n) — sin arreglos ni pilas explícitas
  imprimirAlReves() {
    function imprimirNodo(nodo) {
      if (nodo === null) return;
      imprimirNodo(nodo.siguiente);
      console.log(nodo.dato);
    }

    imprimirNodo(this.cabeza);
  }
}

module.exports = ListaEnlazada;