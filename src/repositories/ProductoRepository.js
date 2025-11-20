/**
 * Repositorio para operaciones CRUD de Productos
 */

import { BaseRepository } from './BaseRepository.js';
import { API_ENDPOINTS } from '../config/api.config.js';
import { Producto } from '../models/Producto.js';

export class ProductoRepository extends BaseRepository {
  /**
   * Obtiene todos los productos
   * @returns {Promise<Producto[]>}
   */
  async getAll() {
    const response = await this.get(API_ENDPOINTS.PRODUCTOS.LIST);
    return response.data.map(data => Producto.fromAPI(data));
  }

  /**
   * Obtiene un producto por ID
   * @param {string|number} id
   * @returns {Promise<Producto>}
   */
  async getById(id) {
    const response = await this.get(API_ENDPOINTS.PRODUCTOS.GET(id));
    return Producto.fromAPI(response.data);
  }

  /**
   * Obtiene productos por categoría
   * @param {string|number} categoryId
   * @returns {Promise<Producto[]>}
   */
  async getByCategory(categoryId) {
    const response = await this.get(API_ENDPOINTS.PRODUCTOS.BY_CATEGORY(categoryId));
    return response.data.map(data => Producto.fromAPI(data));
  }

  /**
   * Busca productos por término
   * @param {string} query
   * @returns {Promise<Producto[]>}
   */
  async search(query) {
    const response = await this.get(API_ENDPOINTS.PRODUCTOS.SEARCH(query));
    return response.data.map(data => Producto.fromAPI(data));
  }

  /**
   * Crea un nuevo producto
   * @param {Producto|Object} producto
   * @returns {Promise<Producto>}
   */
  async create(producto) {
    // Convertir a objeto plano si tiene toJSON, sino usar directamente
    const data = typeof producto.toJSON === 'function' ? producto.toJSON() : producto;
    const response = await this.post(
      API_ENDPOINTS.PRODUCTOS.CREATE,
      data
    );
    return Producto.fromAPI(response.data);
  }

  /**
   * Actualiza un producto existente
   * @param {string|number} id
   * @param {Producto|Object} producto
   * @returns {Promise<Producto>}
   */
  async update(id, producto) {
    // Convertir a objeto plano si tiene toJSON, sino usar directamente
    const data = typeof producto.toJSON === 'function' ? producto.toJSON() : producto;
    const response = await this.put(
      API_ENDPOINTS.PRODUCTOS.UPDATE(id),
      data
    );
    return Producto.fromAPI(response.data);
  }

  /**
   * Elimina un producto
   * @param {string|number} id
   * @returns {Promise<boolean>}
   */
  async delete(id) {
    await super.delete(API_ENDPOINTS.PRODUCTOS.DELETE(id));
    return true;
  }
}
