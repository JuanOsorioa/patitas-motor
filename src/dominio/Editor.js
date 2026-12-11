const RegistroClinico = require('./RegistroClinico');
const Pila = require('./Pila');

class Editor {
  constructor(registro) {
    this.registro = registro;
    this.deshacerPila = new Pila();
    this.rehacerPila = new Pila();
  }

  // Registrar una atención nueva
  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.deshacerPila.apilar({ tipo: 'agregar', mascota, atencion });
    this.rehacerPila = new Pila(); // acción nueva invalida rehacer
  }

  // Eliminar la primera atención que cumpla la condición
  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (!historial) return null;
    const dato = historial.eliminar(condicion);
    if (dato === null) return null;
    this.deshacerPila.apilar({ tipo: 'eliminar', mascota, atencion: dato });
    this.rehacerPila = new Pila();
    return dato;
  }

  deshacer() {
    const accion = this.deshacerPila.desapilar();
    if (accion === null) return null;

    if (accion.tipo === 'agregar') {
      // revertir: eliminar la última coincidencia exacta (por referencia)
      const historial = this.registro.obtenerHistorial(accion.mascota);
      // Como la atención se agregó al final, basta con eliminar la primera
      // que coincida con la referencia exacta del objeto.
      historial.eliminar((a) => a === accion.atencion);
    } else if (accion.tipo === 'eliminar') {
      // revertir: volver a agregar al final (simplificación razonable)
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    }

    this.rehacerPila.apilar(accion);
    return accion;
  }

  rehacer() {
    const accion = this.rehacerPila.desapilar();
    if (accion === null) return null;

    if (accion.tipo === 'agregar') {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else if (accion.tipo === 'eliminar') {
      const historial = this.registro.obtenerHistorial(accion.mascota);
      if (historial) historial.eliminar((a) => a === accion.atencion);
    }

    this.deshacerPila.apilar(accion);
    return accion;
  }
}

module.exports = Editor;