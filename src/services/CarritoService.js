/**
 * Servicio para gestión del carrito de compras
 */

import { Carrito } from '../models/Carrito.js';

export class CarritoService {
  constructor() {
    this.carrito = this.cargarCarrito();
    // Guardar inmediatamente para sincronizar cualquier cambio en la carga
    if (this.carrito.items.length > 0) {
      this.guardarCarrito();
    }
  }

  /**
   * Carga el carrito desde localStorage
   */
  cargarCarrito() {
    try {
      const data = localStorage.getItem('ropafy_carrito');
      if (data) {
        const parsed = JSON.parse(data);
        const carrito = new Carrito();
        
        // Reconstruir items con objetos Producto completos
        carrito.items = (parsed.items || [])
          .filter(item => item && item.producto && item.producto.id)
          .map(item => ({
            key: item.key,
            producto: {
              id: item.producto.id,
              nombre: item.producto.nombre,
              descripcion: item.producto.descripcion || '',
              precio: item.producto.precio,
              precioOriginal: item.producto.precioOriginal,
              imagen: item.producto.imagen,
              categoriaId: item.producto.categoriaId,
              categoriaNombre: item.producto.categoriaNombre || '',
              stock: item.producto.stock || 999,
              talla: item.producto.talla || '',
              color: item.producto.color || '',
              marca: item.producto.marca || '',
              disponible: item.producto.disponible !== false,
              destacado: item.producto.destacado || false
            },
            cantidad: item.cantidad,
            talla: item.talla || '',
            color: item.color || '',
            subtotal: item.subtotal
          }));
        
        carrito.subtotal = parsed.subtotal || 0;
        carrito.descuento = parsed.descuento || 0;
        carrito.codigoPromocion = parsed.codigoPromocion || null;
        
        // Recalcular subtotales
        carrito.items.forEach(item => {
          item.subtotal = item.producto.precio * item.cantidad;
        });
        carrito.calcularSubtotal();
        
        return carrito;
      }
    } catch (error) {
      console.error('Error al cargar carrito:', error);
      // Si hay error, limpiar localStorage corrupto
      localStorage.removeItem('ropafy_carrito');
    }
    return new Carrito();
  }

  /**
   * Guarda el carrito en localStorage
   */
  guardarCarrito() {
    try {
      localStorage.setItem('ropafy_carrito', JSON.stringify(this.carrito.toJSON()));
    } catch (error) {
      console.error('Error al guardar carrito:', error);
    }
  }

  /**
   * Agrega un producto al carrito
   */
  agregarProducto(producto, cantidad = 1, talla = '', color = '') {
    // Validar que el producto existe
    if (!producto || !producto.id) {
      console.error('Producto inválido:', producto);
      throw new Error('Producto no válido. Por favor recarga la página.');
    }

    if (!producto.hayStock(cantidad)) {
      throw new Error('Producto sin stock suficiente');
    }

    this.carrito.agregarProducto(producto, cantidad, talla, color);
    this.guardarCarrito();
    return this.carrito;
  }

  /**
   * Elimina un producto del carrito
   */
  eliminarProducto(productoId, talla = '', color = '') {
    if (!(this.carrito instanceof Carrito)) {
      this.carrito = this.cargarCarrito();
    }
    
    this.carrito.eliminarProducto(productoId, talla, color);
    this.guardarCarrito();
    return this.carrito;
  }

  /**
   * Actualiza la cantidad de un producto
   */
  actualizarCantidad(productoId, cantidad, talla = '', color = '') {
    if (!(this.carrito instanceof Carrito)) {
      this.carrito = this.cargarCarrito();
    }
    
    this.carrito.actualizarCantidad(productoId, cantidad, talla, color);
    this.guardarCarrito();
    return this.carrito;
  }

  /**
   * Aplica un código de promoción
   */
  aplicarPromocion(descuento, codigo) {
    this.carrito.aplicarDescuento(descuento, codigo);
    this.guardarCarrito();
    return this.carrito;
  }

  /**
   * Obtiene el carrito actual
   */
  getCarrito() {
    if (!(this.carrito instanceof Carrito)) {
      this.carrito = this.cargarCarrito();
    }
    return this.carrito;
  }

  /**
   * Vacía el carrito
   */
  vaciarCarrito() {
    this.carrito.vaciar();
    this.guardarCarrito();
    return this.carrito;
  }

  /**
   * Obtiene el número de items en el carrito
   */
  getCantidadItems() {
    return this.carrito.getCantidadTotal();
  }
}
