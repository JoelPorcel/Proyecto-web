/**
 * Servicio para operaciones administrativas
 */

import { ProductoRepository } from '../repositories/ProductoRepository.js';
import { CategoriaRepository } from '../repositories/CategoriaRepository.js';
import { PedidoRepository } from '../repositories/PedidoRepository.js';
import { ClienteRepository } from '../repositories/ClienteRepository.js';

export class AdminService {
  constructor() {
    this.productoRepo = new ProductoRepository();
    this.categoriaRepo = new CategoriaRepository();
    this.pedidoRepo = new PedidoRepository();
    this.clienteRepo = new ClienteRepository();
  }

  // ===== GESTIÓN DE PRODUCTOS =====

  async crearProducto(producto) {
    const validacion = producto.validate();
    if (!validacion.valid) {
      throw new Error(validacion.errors.join(', '));
    }
    return await this.productoRepo.create(producto);
  }

  async actualizarProducto(id, producto) {
    const validacion = producto.validate();
    if (!validacion.valid) {
      throw new Error(validacion.errors.join(', '));
    }
    return await this.productoRepo.update(id, producto);
  }

  async eliminarProducto(id) {
    return await this.productoRepo.delete(id);
  }

  async getProductos() {
    return await this.productoRepo.getAll();
  }

  // ===== GESTIÓN DE CATEGORÍAS =====

  async crearCategoria(categoria) {
    const validacion = categoria.validate();
    if (!validacion.valid) {
      throw new Error(validacion.errors.join(', '));
    }
    return await this.categoriaRepo.create(categoria);
  }

  async actualizarCategoria(id, categoria) {
    const validacion = categoria.validate();
    if (!validacion.valid) {
      throw new Error(validacion.errors.join(', '));
    }
    return await this.categoriaRepo.update(id, categoria);
  }

  async eliminarCategoria(id) {
    return await this.categoriaRepo.delete(id);
  }

  async getCategorias() {
    return await this.categoriaRepo.getAll();
  }

  // ===== GESTIÓN DE PEDIDOS =====

  async getPedidos() {
    return await this.pedidoRepo.getAll();
  }

  async actualizarEstadoPedido(pedidoId, nuevoEstado) {
    const pedido = await this.pedidoRepo.getById(pedidoId);
    pedido.estado = nuevoEstado;
    pedido.fechaActualizacion = new Date();
    return await this.pedidoRepo.update(pedidoId, pedido);
  }

  // ===== ESTADÍSTICAS =====

  async getEstadisticas() {
    try {
      const [productos, pedidos, clientes] = await Promise.all([
        this.productoRepo.getAll(),
        this.pedidoRepo.getAll(),
        this.clienteRepo.getAll()
      ]);

      const ventasTotales = pedidos
        .filter(p => p.estado !== 'cancelado')
        .reduce((sum, p) => sum + p.total, 0);

      const pedidosPendientes = pedidos.filter(p => p.estado === 'pendiente').length;
      const productosDestacados = productos.filter(p => p.destacado).length;
      const productosDisponibles = productos.filter(p => p.disponible && p.stock > 0).length;

      return {
        totalProductos: productos.length,
        productosDisponibles,
        productosDestacados,
        totalPedidos: pedidos.length,
        pedidosPendientes,
        totalClientes: clientes.length,
        ventasTotales,
        promedioVenta: pedidos.length > 0 ? ventasTotales / pedidos.length : 0
      };
    } catch (error) {
      console.error('Error al obtener estadísticas:', error);
      throw error;
    }
  }
}
