/**
 * Modelo de datos para Categoría
 * Representa una categoría de productos en el catálogo
 */

export class Categoria {
  /**
   * @param {Object} data - Datos de la categoría
   * @param {string|number} data.id - Identificador único
   * @param {string} data.nombre - Nombre de la categoría
   * @param {string} data.descripcion - Descripción de la categoría
   * @param {string} data.imagen - URL de la imagen de la categoría
   * @param {boolean} data.activa - Estado de la categoría
   */
  constructor(data = {}) {
    this.id = data.id || null;
    this.nombre = data.nombre || '';
    this.descripcion = data.descripcion || '';
    this.imagen = data.imagen || '';
    this.activa = data.activa !== undefined ? data.activa : true;
  }

  /**
   * Valida los datos de la categoría
   * @returns {Object} - { valid: boolean, errors: string[] }
   */
  validate() {
    const errors = [];

    if (!this.nombre || this.nombre.trim() === '') {
      errors.push('El nombre de la categoría es requerido');
    }

    if (this.nombre.length > 100) {
      errors.push('El nombre no puede exceder 100 caracteres');
    }

    if (this.descripcion.length > 500) {
      errors.push('La descripción no puede exceder 500 caracteres');
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  /**
   * Convierte la instancia a un objeto plano para envío API
   * @returns {Object}
   */
  toJSON() {
    return {
      id: this.id,
      nombre: this.nombre,
      descripcion: this.descripcion,
      imagen: this.imagen,
      activa: this.activa
    };
  }

  /**
   * Crea una instancia desde datos de API
   * @param {Object} data - Datos desde API
   * @returns {Categoria}
   */
  static fromAPI(data) {
    return new Categoria(data);
  }
}
