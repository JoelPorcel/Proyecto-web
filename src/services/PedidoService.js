/**
 * Servicio para gestión de pedidos
 */

import { PedidoRepository } from '../repositories/PedidoRepository.js';
import { Pedido } from '../models/Pedido.js';

export class PedidoService {
  constructor() {
    this.pedidoRepo = new PedidoRepository();
  }

  /**
   * Crea un nuevo pedido
   */
  async crearPedido(datosCompra) {
    try {
      const { cliente, carrito, direccionEnvio, metodoPago, notas } = datosCompra;

      // Validar carrito
      if (!carrito.items || carrito.items.length === 0) {
        throw new Error('El carrito está vacío');
      }

      // Crear pedido
      const pedido = new Pedido({
        clienteId: cliente.id,
        clienteNombre: cliente.getNombreCompleto(),
        items: carrito.items.map(item => ({
          productoId: item.producto.id,
          productoNombre: item.producto.nombre,
          productoImagen: item.producto.imagen,
          precioUnitario: item.producto.precio,
          cantidad: item.cantidad,
          talla: item.talla,
          color: item.color
        })),
        subtotal: carrito.subtotal,
        descuento: carrito.descuento,
        impuestos: carrito.subtotal * 0.16, // 16% IVA
        envio: 0, // Gratis por ahora
        codigoPromocion: carrito.codigoPromocion,
        metodoPago,
        direccionEnvio,
        notas,
        estado: 'pendiente'
      });

      pedido.calcularTotal();

      // Validar pedido
      const validacion = pedido.validate();
      if (!validacion.valid) {
        throw new Error(validacion.errors.join(', '));
      }

      // Guardar en backend
      const pedidoCreado = await this.pedidoRepo.create(pedido);
      return pedidoCreado;
    } catch (error) {
      console.error('Error al crear pedido:', error);
      throw error;
    }
  }

  /**
   * Obtiene pedidos del cliente
   */
  async getPedidosCliente(clienteId) {
    try {
      return await this.pedidoRepo.getByCliente(clienteId);
    } catch (error) {
      console.error('Error al obtener pedidos:', error);
      throw error;
    }
  }

  /**
   * Obtiene todos los pedidos (admin)
   */
  async getTodosPedidos() {
    try {
      return await this.pedidoRepo.getAll();
    } catch (error) {
      console.error('Error al obtener todos los pedidos:', error);
      throw error;
    }
  }

  /**
   * Actualiza el estado de un pedido
   */
  async actualizarEstado(pedidoId, nuevoEstado) {
    try {
      const pedido = await this.pedidoRepo.getById(pedidoId);
      pedido.estado = nuevoEstado;
      pedido.fechaActualizacion = new Date();
      
      return await this.pedidoRepo.update(pedidoId, pedido);
    } catch (error) {
      console.error('Error al actualizar estado del pedido:', error);
      throw error;
    }
  }

  /**
   * Obtiene detalle de un pedido
   */
  async getDetallePedido(pedidoId) {
    try {
      return await this.pedidoRepo.getById(pedidoId);
    } catch (error) {
      console.error('Error al obtener detalle del pedido:', error);
      throw error;
    }
  }
}
