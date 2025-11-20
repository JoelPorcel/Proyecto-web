/**
 * Configuración de la API Backend (Python/FastAPI)
 * 
 * IMPORTANTE: Reemplazar API_BASE_URL con la URL de tu servidor backend
 * En desarrollo: http://localhost:8000
 * En producción: https://tu-dominio.com/api
 */

// URL base del backend Python
export const API_BASE_URL = 'http://localhost:8000/api';

// MODO DESARROLLO: Usar datos mock (cambiar a false cuando el backend esté corriendo)
export const USE_MOCK_DATA = false; // ← Backend corriendo en http://localhost:8000

/**
 * Configuración de endpoints por entidad (REST API)
 */
export const API_ENDPOINTS = {
  CATEGORIAS: {
    LIST: `${API_BASE_URL}/categorias/`,
    GET: (id) => `${API_BASE_URL}/categorias/${id}`,
    CREATE: `${API_BASE_URL}/categorias/`,
    UPDATE: (id) => `${API_BASE_URL}/categorias/${id}`,
    DELETE: (id) => `${API_BASE_URL}/categorias/${id}`,
  },
  PRODUCTOS: {
    LIST: `${API_BASE_URL}/productos/`,
    GET: (id) => `${API_BASE_URL}/productos/${id}`,
    CREATE: `${API_BASE_URL}/productos/`,
    UPDATE: (id) => `${API_BASE_URL}/productos/${id}`,
    DELETE: (id) => `${API_BASE_URL}/productos/${id}`,
    BY_CATEGORY: (categoryId) => `${API_BASE_URL}/productos/?categoria_id=${categoryId}`,
    SEARCH: (query) => `${API_BASE_URL}/productos/?search=${encodeURIComponent(query)}`,
  },
  CLIENTES: {
    LIST: `${API_BASE_URL}/clientes/`,
    GET: (id) => `${API_BASE_URL}/clientes/${id}`,
    CREATE: `${API_BASE_URL}/clientes/`,
    UPDATE: (id) => `${API_BASE_URL}/clientes/${id}`,
    DELETE: (id) => `${API_BASE_URL}/clientes/${id}`,
  },
  USUARIOS: {
    LIST: `${API_BASE_URL}/usuarios/`,
    GET: (id) => `${API_BASE_URL}/usuarios/${id}`,
    ME: `${API_BASE_URL}/usuarios/me`,
    CREATE: `${API_BASE_URL}/auth/register`,
    UPDATE: (id) => `${API_BASE_URL}/usuarios/${id}`,
    DELETE: (id) => `${API_BASE_URL}/usuarios/${id}`,
    LOGIN: `${API_BASE_URL}/auth/login`,
    REGISTER: `${API_BASE_URL}/auth/register`,
  },
  PEDIDOS: {
    LIST: `${API_BASE_URL}/pedidos/`,
    GET: (id) => `${API_BASE_URL}/pedidos/${id}`,
    CREATE: `${API_BASE_URL}/pedidos/`,
    UPDATE: (id) => `${API_BASE_URL}/pedidos/${id}`,
    DELETE: (id) => `${API_BASE_URL}/pedidos/${id}`,
    BY_CLIENTE: (clienteId) => `${API_BASE_URL}/pedidos/?clienteId=${clienteId}`,
  },
  PROMOCIONES: {
    LIST: `${API_BASE_URL}/promociones/`,
    GET: (id) => `${API_BASE_URL}/promociones/${id}`,
    CREATE: `${API_BASE_URL}/promociones/`,
    UPDATE: (id) => `${API_BASE_URL}/promociones/${id}`,
    DELETE: (id) => `${API_BASE_URL}/promociones/${id}`,
    VALIDATE: (codigo) => `${API_BASE_URL}/promociones/validate/${codigo}`,
  }
};

/**
 * Configuración de timeouts y reintentos
 */
export const API_CONFIG = {
  TIMEOUT: 30000, // 30 segundos
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // 1 segundo
};
