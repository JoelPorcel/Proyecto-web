/**
 * Modelo de datos para Cliente
 * Representa un cliente/usuario de la plataforma
 */

export class Cliente {
  /**
   * @param {Object} data - Datos del cliente
   * @param {string|number} data.id - Identificador único
   * @param {string} data.nombre - Nombre del cliente
   * @param {string} data.apellido - Apellido del cliente
   * @param {string} data.email - Correo electrónico
   * @param {string} data.telefono - Teléfono de contacto
   * @param {string} data.direccion - Dirección de envío
   * @param {string} data.ciudad - Ciudad
   * @param {string} data.codigoPostal - Código postal
   * @param {string} data.pais - País
   * @param {Date|string} data.fechaRegistro - Fecha de registro
   * @param {boolean} data.activo - Estado del cliente
   */
  constructor(data = {}) {
    this.id = data.id || null;
    this.nombre = data.nombre || '';
    this.apellido = data.apellido || '';
    this.email = data.email || '';
    this.telefono = data.telefono || '';
    this.direccion = data.direccion || '';
    this.ciudad = data.ciudad || '';
    this.codigoPostal = data.codigoPostal || '';
    this.pais = data.pais || '';
    this.fechaRegistro = data.fechaRegistro ? new Date(data.fechaRegistro) : new Date();
    this.activo = data.activo !== undefined ? data.activo : true;
  }

  /**
   * Obtiene el nombre completo del cliente
   * @returns {string}
   */
  getNombreCompleto() {
    return `${this.nombre} ${this.apellido}`.trim();
  }

  /**
   * Obtiene la dirección completa
   * @returns {string}
   */
  getDireccionCompleta() {
    const partes = [this.direccion, this.ciudad, this.codigoPostal, this.pais].filter(Boolean);
    return partes.join(', ');
  }

  /**
   * Valida los datos del cliente
   * @returns {Object} - { valid: boolean, errors: string[] }
   */
  validate() {
    const errors = [];

    if (!this.nombre || this.nombre.trim() === '') {
      errors.push('El nombre es requerido');
    }

    if (!this.apellido || this.apellido.trim() === '') {
      errors.push('El apellido es requerido');
    }

    if (!this.email || this.email.trim() === '') {
      errors.push('El email es requerido');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
      errors.push('El email no es válido');
    }

    if (this.telefono && !/^[\d\s\-\+\(\)]+$/.test(this.telefono)) {
      errors.push('El teléfono no es válido');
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
      apellido: this.apellido,
      email: this.email,
      telefono: this.telefono,
      direccion: this.direccion,
      ciudad: this.ciudad,
      codigoPostal: this.codigoPostal,
      pais: this.pais,
      fechaRegistro: this.fechaRegistro.toISOString(),
      activo: this.activo
    };
  }

  /**
   * Crea una instancia desde datos de API
   * @param {Object} data - Datos desde API
   * @returns {Cliente}
   */
  static fromAPI(data) {
    return new Cliente(data);
  }
}
