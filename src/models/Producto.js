/**
 * Modelo de datos para Producto
 * Representa un artículo de ropa en el catálogo
 */

export class Producto {
  /**
   * @param {Object} data - Datos del producto
   * @param {string|number} data.id - Identificador único
   * @param {string} data.nombre - Nombre del producto
   * @param {string} data.descripcion - Descripción del producto
   * @param {number} data.precio - Precio del producto
   * @param {number} data.precioOriginal - Precio original (para descuentos)
   * @param {string} data.imagen - URL de la imagen principal
   * @param {string[]} data.imagenes - Array de URLs de imágenes
   * @param {string|number} data.categoriaId - ID de la categoría
   * @param {string} data.categoriaNombre - Nombre de la categoría
   * @param {number} data.stock - Cantidad en stock
   * @param {string} data.talla - Talla del producto
   * @param {string[]} data.tallas - Tallas disponibles
   * @param {string} data.color - Color del producto
   * @param {string[]} data.colores - Colores disponibles
   * @param {string} data.marca - Marca del producto
   * @param {boolean} data.disponible - Disponibilidad del producto
   * @param {boolean} data.destacado - Si es un producto destacado
   */
  constructor(data = {}) {
    this.id = data.id || null;
    this.nombre = data.nombre || '';
    this.descripcion = data.descripcion || '';
    this.precio = parseFloat(data.precio) || 0;
    this.precioOriginal = parseFloat(data.precioOriginal) || null;
    this.imagen = data.imagen || '';
    this.imagenes = Array.isArray(data.imagenes) ? data.imagenes : [data.imagen || ''];
    this.categoriaId = data.categoriaId || null;
    this.categoriaNombre = data.categoriaNombre || '';
    this.stock = parseInt(data.stock) || 0;
    this.talla = data.talla || '';
    this.tallas = Array.isArray(data.tallas) ? data.tallas : [];
    this.color = data.color || '';
    this.colores = Array.isArray(data.colores) ? data.colores : [];
    this.marca = data.marca || '';
    this.disponible = data.disponible !== undefined ? data.disponible : true;
    this.destacado = data.destacado || false;
  }

  /**
   * Calcula el porcentaje de descuento
   * @returns {number}
   */
  getDescuento() {
    if (!this.precioOriginal || this.precioOriginal <= this.precio) {
      return 0;
    }
    return Math.round(((this.precioOriginal - this.precio) / this.precioOriginal) * 100);
  }

  /**
   * Verifica si el producto tiene descuento
   * @returns {boolean}
   */
  tieneDescuento() {
    return this.getDescuento() > 0;
  }

  /**
   * Verifica si el producto está en stock
   * @param {number} cantidad - Cantidad a verificar
   * @returns {boolean}
   */
  hayStock(cantidad = 1) {
    return this.stock >= cantidad && this.disponible;
  }

  /**
   * Valida los datos del producto
   * @returns {Object} - { valid: boolean, errors: string[] }
   */
  validate() {
    const errors = [];

    if (!this.nombre || this.nombre.trim() === '') {
      errors.push('El nombre del producto es requerido');
    }

    if (this.nombre.length > 200) {
      errors.push('El nombre no puede exceder 200 caracteres');
    }

    if (this.precio <= 0) {
      errors.push('El precio debe ser mayor a 0');
    }

    if (this.stock < 0) {
      errors.push('El stock no puede ser negativo');
    }

    if (!this.categoriaId) {
      errors.push('La categoría es requerida');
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
      precio: this.precio,
      precioOriginal: this.precioOriginal,
      imagen: this.imagen,
      imagenes: this.imagenes,
      categoriaId: this.categoriaId,
      categoriaNombre: this.categoriaNombre,
      stock: this.stock,
      talla: this.talla,
      tallas: this.tallas,
      color: this.color,
      colores: this.colores,
      marca: this.marca,
      disponible: this.disponible,
      destacado: this.destacado
    };
  }

  /**
   * Crea una instancia desde datos de API
   * @param {Object} data - Datos desde API
   * @returns {Producto}
   */
  static fromAPI(data) {
    return new Producto(data);
  }
}
