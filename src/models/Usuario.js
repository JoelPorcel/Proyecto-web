/**
 * Modelo de datos para Usuario
 * Representa un usuario del sistema (cliente o administrador)
 */

export class Usuario {
  /**
   * @param {Object} data - Datos del usuario
   * @param {string|number} data.id - Identificador único
   * @param {string} data.username - Nombre de usuario
   * @param {string} data.email - Correo electrónico
   * @param {string} data.password - Contraseña (solo para envío, nunca se recibe)
   * @param {string} data.rol - Rol del usuario (cliente, administrador)
   * @param {string|number} data.clienteId - ID del cliente asociado
   * @param {string} data.nombre - Nombre del usuario
   * @param {string} data.apellido - Apellido del usuario
   * @param {Date|string} data.fechaCreacion - Fecha de creación
   * @param {Date|string} data.ultimoAcceso - Último acceso
   * @param {boolean} data.activo - Estado del usuario
   */
  constructor(data = {}) {
    this.id = data.id || null;
    this.username = data.username || '';
    this.email = data.email || '';
    this.password = data.password || ''; // Solo para envío
    this.rol = data.rol || 'cliente';
    this.clienteId = data.clienteId || null;
    this.nombre = data.nombre || '';
    this.apellido = data.apellido || '';
    this.fechaCreacion = data.fechaCreacion ? new Date(data.fechaCreacion) : new Date();
    this.ultimoAcceso = data.ultimoAcceso ? new Date(data.ultimoAcceso) : null;
    this.activo = data.activo !== undefined ? data.activo : true;
  }

  /**
   * Obtiene el nombre completo del usuario
   * @returns {string}
   */
  getNombreCompleto() {
    return `${this.nombre} ${this.apellido}`.trim() || this.username;
  }

  /**
   * Verifica si el usuario es administrador
   * @returns {boolean}
   */
  esAdministrador() {
    return this.rol === 'administrador' || this.rol === 'admin';
  }

  /**
   * Verifica si el usuario es cliente
   * @returns {boolean}
   */
  esCliente() {
    return this.rol === 'cliente';
  }

  /**
   * Valida los datos del usuario
   * @param {boolean} esNuevo - Si es un usuario nuevo (requiere password)
   * @returns {Object} - { valid: boolean, errors: string[] }
   */
  validate(esNuevo = false) {
    const errors = [];

    if (!this.username || this.username.trim() === '') {
      errors.push('El nombre de usuario es requerido');
    }

    if (this.username.length < 3) {
      errors.push('El nombre de usuario debe tener al menos 3 caracteres');
    }

    if (!this.email || this.email.trim() === '') {
      errors.push('El email es requerido');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
      errors.push('El email no es válido');
    }

    if (esNuevo && (!this.password || this.password.length < 6)) {
      errors.push('La contraseña debe tener al menos 6 caracteres');
    }

    if (!['cliente', 'administrador', 'admin'].includes(this.rol)) {
      errors.push('El rol no es válido');
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  /**
   * Convierte la instancia a un objeto plano para envío API
   * @param {boolean} includePassword - Si se debe incluir la contraseña
   * @returns {Object}
   */
  toJSON(includePassword = false) {
    const data = {
      id: this.id,
      username: this.username,
      email: this.email,
      rol: this.rol,
      clienteId: this.clienteId,
      nombre: this.nombre,
      apellido: this.apellido,
      fechaCreacion: this.fechaCreacion.toISOString(),
      ultimoAcceso: this.ultimoAcceso ? this.ultimoAcceso.toISOString() : null,
      activo: this.activo
    };

    if (includePassword && this.password) {
      data.password = this.password;
    }

    return data;
  }

  /**
   * Crea una instancia desde datos de API
   * @param {Object} data - Datos desde API
   * @returns {Usuario}
   */
  static fromAPI(data) {
    return new Usuario(data);
  }
}
