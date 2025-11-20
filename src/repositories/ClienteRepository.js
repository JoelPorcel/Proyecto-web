/**
 * Repositorio para operaciones CRUD de Clientes
 */

import { BaseRepository } from './BaseRepository.js';
import { API_ENDPOINTS } from '../config/api.config.js';
import { Cliente } from '../models/Cliente.js';

export class ClienteRepository extends BaseRepository {
  /**
   * Obtiene todos los clientes
   * @returns {Promise<Cliente[]>}
   */
  async getAll() {
    const response = await this.get(API_ENDPOINTS.CLIENTES.LIST);
    return response.data.map(data => Cliente.fromAPI(data));
  }

  /**
   * Obtiene un cliente por ID
   * @param {string|number} id
   * @returns {Promise<Cliente>}
   */
  async getById(id) {
    const response = await this.get(API_ENDPOINTS.CLIENTES.GET(id));
    return Cliente.fromAPI(response.data);
  }

  /**
   * Crea un nuevo cliente
   * @param {Cliente} cliente
   * @returns {Promise<Cliente>}
   */
  async create(cliente) {
    const response = await this.post(
      API_ENDPOINTS.CLIENTES.CREATE,
      cliente.toJSON()
    );
    return Cliente.fromAPI(response.data);
  }

  /**
   * Actualiza un cliente existente
   * @param {string|number} id
   * @param {Cliente} cliente
   * @returns {Promise<Cliente>}
   */
  async update(id, cliente) {
    const response = await this.put(
      API_ENDPOINTS.CLIENTES.UPDATE(id),
      cliente.toJSON()
    );
    return Cliente.fromAPI(response.data);
  }

  /**
   * Elimina un cliente
   * @param {string|number} id
   * @returns {Promise<boolean>}
   */
  async delete(id) {
    await super.delete(API_ENDPOINTS.CLIENTES.DELETE(id));
    return true;
  }
}
