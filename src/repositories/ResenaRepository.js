import { BaseRepository } from './BaseRepository';

class ResenaRepository extends BaseRepository {
  constructor() {
    super('/resenas');
  }

  /**
   * Obtener reseñas de un producto específico
   */
  async getByProducto(productoId) {
    try {
      const response = await this.api.get(`${this.endpoint}/producto/${productoId}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener reseñas del producto:', error);
      throw error;
    }
  }

  /**
   * Obtener reseñas de un usuario específico
   */
  async getByUsuario(usuarioId) {
    try {
      const response = await this.api.get(`${this.endpoint}/usuario/${usuarioId}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener reseñas del usuario:', error);
      throw error;
    }
  }

  /**
   * Obtener mis reseñas (usuario autenticado)
   */
  async getMisResenas() {
    try {
      const response = await this.api.get(`${this.endpoint}/mis-resenas`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener mis reseñas:', error);
      throw error;
    }
  }

  /**
   * Obtener estadísticas de calificaciones de un producto
   */
  async getEstadisticas(productoId) {
    try {
      const response = await this.api.get(`${this.endpoint}/producto/${productoId}/estadisticas`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener estadísticas:', error);
      throw error;
    }
  }

  /**
   * Obtener todas las reseñas (para admin)
   */
  async getAll() {
    try {
      const response = await this.api.get(this.endpoint);
      return response.data;
    } catch (error) {
      console.error('Error al obtener todas las reseñas:', error);
      throw error;
    }
  }

  /**
   * Crear una nueva reseña
   */
  async crear(data) {
    try {
      const response = await this.api.post(this.endpoint, data);
      return response.data;
    } catch (error) {
      console.error('Error al crear reseña:', error);
      throw error;
    }
  }

  /**
   * Actualizar una reseña existente
   */
  async actualizar(id, data) {
    try {
      const response = await this.api.put(`${this.endpoint}/${id}`, data);
      return response.data;
    } catch (error) {
      console.error('Error al actualizar reseña:', error);
      throw error;
    }
  }

  /**
   * Eliminar una reseña
   */
  async eliminar(id) {
    try {
      const response = await this.api.delete(`${this.endpoint}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al eliminar reseña:', error);
      throw error;
    }
  }
}

export { ResenaRepository };
