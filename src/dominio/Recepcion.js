const Cola = require('./Cola');

class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  registrarLlegada(turno) {
    if (turno.tipo === 'Urgencia') this.urgencias.encolar(turno);
    else this.generales.encolar(turno);
  }

  // Atiende primero urgencias, luego generales
  llamarSiguiente() {
    if (!this.urgencias.estaVacia()) return this.urgencias.desencolar();
    if (!this.generales.estaVacia()) return this.generales.desencolar();
    return null;
  }

  hayPacientes() {
    return !this.urgencias.estaVacia() || !this.generales.estaVacia();
  }
}

module.exports = Recepcion;