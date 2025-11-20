/**
 * Repositorio base con funcionalidades comunes para comunicación con API
 */

import { API_CONFIG } from '../config/api.config.js';

export class BaseRepository {
  /**
   * Realiza una petición HTTP a la API
   * @param {string} url - URL del endpoint
   * @param {Object} options - Opciones de fetch
   * @returns {Promise<any>}
   */
  async request(url, options = {}) {
    // Log para debugging
    console.log('🔵 Llamando a:', url);
    console.log('🔵 Método:', options.method || 'GET');
    
    // Headers para FastAPI backend
    const defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };

    // Agregar token de autenticación si existe
    const token = localStorage.getItem('token');
    if (token) {
      defaultHeaders['Authorization'] = `Bearer ${token}`;
      console.log('🔐 Token incluido en headers');
    } else {
      console.warn('⚠️ No hay token en localStorage');
    }

    const defaultOptions = {
      headers: {
        ...defaultHeaders,
        ...(options.headers || {})
      },
      ...options
    };

    console.log('📋 Headers finales:', defaultOptions.headers);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);

      const response = await fetch(url, {
        ...defaultOptions,
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        let errorMessage = response.statusText;
        try {
          const errorData = await response.json();
          // El backend devuelve el error en el campo 'detail'
          errorMessage = errorData.detail || errorMessage;
        } catch {
          // Si no es JSON, usar el texto plano
          try {
            const errorText = await response.text();
            errorMessage = errorText || errorMessage;
          } catch {
            // Ignorar si no hay texto
          }
        }
        console.error('❌ Error HTTP:', response.status, errorMessage);
        throw new Error(errorMessage);
      }

      // Si es 204 No Content, no hay body que parsear
      if (response.status === 204) {
        console.log('✅ Operación exitosa (204 No Content)');
        return { data: null };
      }

      const data = await response.json();
      console.log('✅ Respuesta:', data);
      
      // Python backend devuelve directamente los datos, no un wrapper
      return { data };
    } catch (error) {
      if (error.name === 'AbortError') {
        throw new Error('La petición ha excedido el tiempo de espera');
      }
      console.error('❌ Error en request:', error);
      throw error;
    }
  }

  /**
   * Realiza un GET request
   * @param {string} url
   * @returns {Promise<any>}
   */
  async get(url) {
    return this.request(url, { method: 'GET' });
  }

  /**
   * Realiza un POST request
   * @param {string} url
   * @param {Object} data
   * @returns {Promise<any>}
   */
  async post(url, data) {
    console.log('📤 POST Data:', data);
    return this.request(url, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  /**
   * Realiza un PUT request
   * @param {string} url
   * @param {Object} data
   * @returns {Promise<any>}
   */
  async put(url, data) {
    return this.request(url, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  /**
   * Realiza un DELETE request
   * @param {string} url
   * @returns {Promise<any>}
   */
  async delete(url) {
    return this.request(url, { method: 'DELETE' });
  }
}
