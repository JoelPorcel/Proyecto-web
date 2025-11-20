/**
 * Repositorio para operaciones CRUD de Categorías
 */

import { BaseRepository } from './BaseRepository.js';
import { API_ENDPOINTS } from '../config/api.config.js';
import { Categoria } from '../models/Categoria.js';

export class CategoriaRepository extends BaseRepository {
  /**
   * Obtiene todas las categorías
   * @returns {Promise<Categoria[]>}
   */
  async getAll() {
    const response = await this.get(API_ENDPOINTS.CATEGORIAS.LIST);
    return response.data.map(data => Categoria.fromAPI(data));
  }

  /**
   * Obtiene una categoría por ID
   * @param {string|number} id
   * @returns {Promise<Categoria>}
   */
  async getById(id) {
    const response = await this.get(API_ENDPOINTS.CATEGORIAS.GET(id));
    return Categoria.fromAPI(response.data);
  }

  /**
   * Crea una nueva categoría
   * @param {Categoria|Object} categoria
   * @returns {Promise<Categoria>}
   */
  async create(categoria) {
    // Aceptar tanto objetos Categoria como objetos planos
    const data = typeof categoria.toJSON === 'function' ? categoria.toJSON() : categoria;
    const response = await this.post(
      API_ENDPOINTS.CATEGORIAS.CREATE,
      data
    );
    return Categoria.fromAPI(response.data);
  }

  /**
   * Actualiza una categoría existente
   * @param {string|number} id
   * @param {Categoria|Object} categoria
   * @returns {Promise<Categoria>}
   */
  async update(id, categoria) {
    // Aceptar tanto objetos Categoria como objetos planos
    const data = typeof categoria.toJSON === 'function' ? categoria.toJSON() : categoria;
    const response = await this.put(
      API_ENDPOINTS.CATEGORIAS.UPDATE(id),
      data
    );
    return Categoria.fromAPI(response.data);
  }

  /**
   * Elimina una categoría
   * @param {string|number} id
   * @returns {Promise<boolean>}
   */
  async delete(id) {
    await super.delete(API_ENDPOINTS.CATEGORIAS.DELETE(id));
    return true;
  }
}
