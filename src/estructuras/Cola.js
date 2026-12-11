const Nodo = require('./Nodo');

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this._tamanio = 0;
  }

  // O(1) — sin ciclos
  encolar(dato) {
    const nuevo = new Nodo(dato);
    if (this.frente === null) {
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      this.final.siguiente = nuevo;
      this.final = nuevo;
    }
    this._tamanio++;
  }

  // O(1) — sin ciclos
  desencolar() {
    if (this.frente === null) return null;
    const dato = this.frente.dato;
    this.frente = this.frente.siguiente;
    if (this.frente === null) this.final = null;
    this._tamanio--;
    return dato;
  }

  // O(1)
  verFrente() {
    return this.frente === null ? null : this.frente.dato;
  }

  // O(1)
  estaVacia() {
    return this.frente === null;
  }

  // O(1)
  tamanio() {
    return this._tamanio;
  }
}

module.exports = Cola;