const Nodo = require('./Nodo');

/**
 * Pila construida con nodos enlazados.
 * Justificación: mantiene coherencia con el resto del motor (Nodo),
 * todas las operaciones son O(1) sin reallocaciones y no depende del
 * tamaño del array subyacente (como ocurre con push/pop de arreglos en V8
 * cuando se redimensiona el backing store).
 */
class Pila {
  constructor() {
    this.tope = null;
    this._tamanio = 0;
  }

  // O(1)
  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.tope;
    this.tope = nuevo;
    this._tamanio++;
  }

  // O(1)
  desapilar() {
    if (this.tope === null) return null;
    const dato = this.tope.dato;
    this.tope = this.tope.siguiente;
    this._tamanio--;
    return dato;
  }

  // O(1)
  verTope() {
    return this.tope === null ? null : this.tope.dato;
  }

  // O(1)
  estaVacia() {
    return this.tope === null;
  }

  // O(1)
  tamanio() {
    return this._tamanio;
  }
}

module.exports = Pila;