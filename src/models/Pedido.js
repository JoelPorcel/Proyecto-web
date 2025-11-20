/**
 * Modelo de datos para Pedido y PedidoItem
 */

export class Pedido {
  constructor(data = {}) {
    this.id = data.id || null;
    this.clienteId = data.clienteId || null;
    this.clienteNombre = data.clienteNombre || '';
    this.items = Array.isArray(data.items) ? data.items.map(item => new PedidoItem(item)) : [];
    this.subtotal = parseFloat(data.subtotal) || 0;
    this.descuento = parseFloat(data.descuento) || 0;
    this.impuestos = parseFloat(data.impuestos) || 0;
    this.envio = parseFloat(data.envio) || 0;
    this.total = parseFloat(data.total) || 0;
    this.estado = data.estado || 'pendiente';
    this.metodoPago = data.metodoPago || '';
    this.direccionEnvio = data.direccionEnvio || '';
    this.codigoPromocion = data.codigoPromocion || '';
    this.fechaCreacion = data.fechaCreacion ? new Date(data.fechaCreacion) : new Date();
    this.fechaActualizacion = data.fechaActualizacion ? new Date(data.fechaActualizacion) : new Date();
    this.notas = data.notas || '';
  }

  calcularTotal() {
    this.subtotal = this.items.reduce((sum, item) => sum + item.subtotal, 0);
    this.total = this.subtotal - this.descuento + this.impuestos + this.envio;
  }

  validate() {
    const errors = [];
    if (!this.clienteId) errors.push('El cliente es requerido');
    if (!this.items || this.items.length === 0) errors.push('El pedido debe tener al menos un producto');
    if (!this.direccionEnvio) errors.push('La dirección de envío es requerida');
    if (!this.metodoPago) errors.push('El método de pago es requerido');
    return { valid: errors.length === 0, errors };
  }

  toJSON() {
    return {
      id: this.id,
      clienteId: this.clienteId,
      clienteNombre: this.clienteNombre,
      items: this.items.map(item => item.toJSON()),
      subtotal: this.subtotal,
      descuento: this.descuento,
      impuestos: this.impuestos,
      envio: this.envio,
      total: this.total,
      estado: this.estado,
      metodoPago: this.metodoPago,
      direccionEnvio: this.direccionEnvio,
      codigoPromocion: this.codigoPromocion,
      fechaCreacion: this.fechaCreacion.toISOString(),
      fechaActualizacion: this.fechaActualizacion.toISOString(),
      notas: this.notas
    };
  }

  static fromAPI(data) {
    return new Pedido(data);
  }
}

export class PedidoItem {
  constructor(data = {}) {
    this.productoId = data.productoId || null;
    this.productoNombre = data.productoNombre || '';
    this.productoImagen = data.productoImagen || '';
    this.precioUnitario = parseFloat(data.precioUnitario) || 0;
    this.cantidad = parseInt(data.cantidad) || 1;
    this.subtotal = parseFloat(data.subtotal) || 0;
    this.talla = data.talla || '';
    this.color = data.color || '';
    
    if (this.subtotal === 0) {
      this.calcularSubtotal();
    }
  }

  calcularSubtotal() {
    this.subtotal = this.precioUnitario * this.cantidad;
  }

  toJSON() {
    return {
      productoId: this.productoId,
      productoNombre: this.productoNombre,
      productoImagen: this.productoImagen,
      precioUnitario: this.precioUnitario,
      cantidad: this.cantidad,
      subtotal: this.subtotal,
      talla: this.talla,
      color: this.color
    };
  }
}
