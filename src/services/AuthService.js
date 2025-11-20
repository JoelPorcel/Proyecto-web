/**
 * Servicio para autenticación y gestión de sesiones
 */

import { UsuarioRepository } from '../repositories/UsuarioRepository.js';
import { ClienteRepository } from '../repositories/ClienteRepository.js';
import { Usuario } from '../models/Usuario.js';

export class AuthService {
  constructor() {
    this.usuarioRepo = new UsuarioRepository();
    this.clienteRepo = new ClienteRepository();
    this.currentUser = this.cargarSesion();
  }

  /**
   * Inicia sesión
   */
  static async login(username, password) {
    try {
      const usuarioRepo = new UsuarioRepository();
      const { usuario, token } = await usuarioRepo.login(username, password);
      
      return { usuario, token };
    } catch (error) {
      console.error('Error en login:', error);
      throw new Error('Usuario o contraseña incorrectos');
    }
  }

  /**
   * Registra un nuevo usuario
   */
  static async register(userData) {
    try {
      const usuarioRepo = new UsuarioRepository();
      const response = await usuarioRepo.register(userData);
      return response;
    } catch (error) {
      console.error('Error en registro:', error);
      throw new Error(error.message || 'Error al registrarse');
    }
  }

  /**
   * Cierra sesión
   */
  logout() {
    console.log('🚪 Cerrando sesión...');
    this.currentUser = null;
    localStorage.removeItem('ropafy_user');
    localStorage.removeItem('ropafy_token');
    console.log('✅ Sesión cerrada correctamente');
  }

  /**
   * Registra un nuevo cliente
   */
  async registrar(datosCliente, datosUsuario) {
    try {
      // Crear cliente
      const cliente = await this.clienteRepo.create(datosCliente);
      
      // Crear usuario asociado
      datosUsuario.clienteId = cliente.id;
      datosUsuario.rol = 'cliente';
      const usuario = await this.usuarioRepo.create(datosUsuario);
      
      return { cliente, usuario };
    } catch (error) {
      console.error('Error en registro:', error);
      throw error;
    }
  }

  /**
   * Obtiene el usuario actual
   */
  getCurrentUser() {
    return this.currentUser;
  }

  /**
   * Verifica si hay sesión activa
   */
  isAuthenticated() {
    return this.currentUser !== null;
  }

  /**
   * Verifica si el usuario es administrador
   */
  isAdmin() {
    return this.currentUser && this.currentUser.esAdministrador();
  }

  /**
   * Guarda la sesión en localStorage
   */
  guardarSesion(usuario, token) {
    try {
      localStorage.setItem('ropafy_user', JSON.stringify(usuario.toJSON()));
      localStorage.setItem('ropafy_token', token);
    } catch (error) {
      console.error('Error al guardar sesión:', error);
    }
  }

  /**
   * Carga la sesión desde localStorage
   */
  cargarSesion() {
    try {
      const userData = localStorage.getItem('ropafy_user');
      if (userData) {
        return Usuario.fromAPI(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Error al cargar sesión:', error);
    }
    return null;
  }

  /**
   * Obtiene el token de autenticación
   */
  getToken() {
    return localStorage.getItem('ropafy_token');
  }
}
