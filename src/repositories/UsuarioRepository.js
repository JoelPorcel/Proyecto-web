/**
 * Repositorio para operaciones CRUD de Usuarios y autenticación
 */

import { BaseRepository } from './BaseRepository.js';
import { API_ENDPOINTS } from '../config/api.config.js';
import { Usuario } from '../models/Usuario.js';

export class UsuarioRepository extends BaseRepository {
  /**
   * Realiza login de usuario
   * @param {string} username
   * @param {string} password
   * @returns {Promise<{usuario: Usuario, token: string}>}
   */
  async login(username, password) {
    const response = await this.post(API_ENDPOINTS.USUARIOS.LOGIN, {
      username,
      password
    });
    return {
      usuario: Usuario.fromAPI(response.data.usuario),
      token: response.data.token
    };
  }

  /**
   * Registra un nuevo usuario
   * @param {Object} userData - Datos del usuario {username, email, password, nombre, apellido}
   * @returns {Promise<Usuario>}
   */
  async register(userData) {
    const response = await this.post(API_ENDPOINTS.USUARIOS.REGISTER, userData);
    return Usuario.fromAPI(response.data);
  }

  /**
   * Obtiene todos los usuarios
   * @returns {Promise<Usuario[]>}
   */
  async getAll() {
    const response = await this.get(API_ENDPOINTS.USUARIOS.LIST);
    return response.data.map(data => Usuario.fromAPI(data));
  }

  /**
   * Obtiene un usuario por ID
   * @param {string|number} id
   * @returns {Promise<Usuario>}
   */
  async getById(id) {
    const response = await this.get(API_ENDPOINTS.USUARIOS.GET(id));
    return Usuario.fromAPI(response.data);
  }

  /**
   * Crea un nuevo usuario
   * @param {Usuario} usuario
   * @returns {Promise<Usuario>}
   */
  async create(usuario) {
    const response = await this.post(
      API_ENDPOINTS.USUARIOS.CREATE,
      usuario.toJSON(true)
    );
    return Usuario.fromAPI(response.data);
  }

  /**
   * Actualiza un usuario existente
   * @param {string|number} id
   * @param {Usuario} usuario
   * @returns {Promise<Usuario>}
   */
  async update(id, usuario) {
    const response = await this.put(
      API_ENDPOINTS.USUARIOS.UPDATE(id),
      usuario.toJSON(false)
    );
    return Usuario.fromAPI(response.data);
  }

  /**
   * Elimina un usuario
   * @param {string|number} id
   * @returns {Promise<boolean>}
   */
  async delete(id) {
    await super.delete(API_ENDPOINTS.USUARIOS.DELETE(id));
    return true;
  }
}
