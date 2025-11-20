/**
 * Repositorio para operaciones de Pedidos
 */

import { BaseRepository } from './BaseRepository.js';
import { API_ENDPOINTS } from '../config/api.config.js';
import { Pedido } from '../models/Pedido.js';

export class PedidoRepository extends BaseRepository {
  /**
   * Obtiene todos los pedidos
   * @returns {Promise<Pedido[]>}
   */
  async getAll() {
    const response = await this.get(API_ENDPOINTS.PEDIDOS.LIST);
    return response.data.map(data => Pedido.fromAPI(data));
  }

  /**
   * Obtiene un pedido por ID
   * @param {string|number} id
   * @returns {Promise<Pedido>}
   */
  async getById(id) {
    const response = await this.get(API_ENDPOINTS.PEDIDOS.GET(id));
    return Pedido.fromAPI(response.data);
  }

  /**
   * Obtiene pedidos de un cliente
   * @param {string|number} clienteId
   * @returns {Promise<Pedido[]>}
   */
  async getByCliente(clienteId) {
    const response = await this.get(API_ENDPOINTS.PEDIDOS.BY_CLIENTE(clienteId));
    return response.data.map(data => Pedido.fromAPI(data));
  }

  /**
   * Crea un nuevo pedido
   * @param {Pedido} pedido
   * @returns {Promise<Pedido>}
   */
  async create(pedido) {
    const response = await this.post(
      API_ENDPOINTS.PEDIDOS.CREATE,
      pedido.toJSON()
    );
    return Pedido.fromAPI(response.data);
  }

  /**
   * Actualiza un pedido existente (cambio de estado)
   * @param {string|number} id
   * @param {Pedido} pedido
   * @returns {Promise<Pedido>}
   */
  async update(id, pedido) {
    const response = await this.put(
      API_ENDPOINTS.PEDIDOS.UPDATE(id),
      pedido.toJSON()
    );
    return Pedido.fromAPI(response.data);
  }
}
