/**
 * Modelo para el Carrito de Compras
 */

export class Carrito {
  constructor() {
    this.items = [];
    this.subtotal = 0;
    this.descuento = 0;
    this.codigoPromocion = null;
  }

  agregarProducto(producto, cantidad = 1, talla = '', color = '') {
    const key = `${producto.id}-${talla}-${color}`;
    const existente = this.items.find(item => 
      item.producto.id === producto.id && 
      item.talla === talla && 
      item.color === color
    );

    if (existente) {
      existente.cantidad += cantidad;
    } else {
      this.items.push({
        key,
        producto,
        cantidad,
        talla,
        color,
        subtotal: producto.precio * cantidad
      });
    }
    
    this.calcularSubtotal();
  }

  eliminarProducto(productoId, talla = '', color = '') {
    this.items = this.items.filter(item => 
      !(item.producto.id === productoId && item.talla === talla && item.color === color)
    );
    this.calcularSubtotal();
  }

  actualizarCantidad(productoId, cantidad, talla = '', color = '') {
    const item = this.items.find(i => 
      i.producto.id === productoId && i.talla === talla && i.color === color
    );
    
    if (item) {
      if (cantidad <= 0) {
        this.eliminarProducto(productoId, talla, color);
      } else {
        item.cantidad = cantidad;
        item.subtotal = item.producto.precio * cantidad;
        this.calcularSubtotal();
      }
    }
  }

  calcularSubtotal() {
    this.subtotal = this.items.reduce((sum, item) => sum + item.subtotal, 0);
  }

  aplicarDescuento(descuento, codigo = null) {
    this.descuento = descuento;
    this.codigoPromocion = codigo;
  }

  getTotal() {
    return Math.max(0, this.subtotal - this.descuento);
  }

  getCantidadTotal() {
    return this.items.reduce((sum, item) => sum + item.cantidad, 0);
  }

  vaciar() {
    this.items = [];
    this.subtotal = 0;
    this.descuento = 0;
    this.codigoPromocion = null;
  }

  toJSON() {
    return {
      items: this.items.map(item => ({
        key: item.key,
        producto: {
          id: item.producto.id,
          nombre: item.producto.nombre,
          descripcion: item.producto.descripcion,
          precio: item.producto.precio,
          precioOriginal: item.producto.precioOriginal,
          imagen: item.producto.imagen,
          categoriaId: item.producto.categoriaId,
          categoriaNombre: item.producto.categoriaNombre,
          stock: item.producto.stock,
          talla: item.producto.talla,
          color: item.producto.color,
          marca: item.producto.marca,
          disponible: item.producto.disponible,
          destacado: item.producto.destacado
        },
        cantidad: item.cantidad,
        talla: item.talla,
        color: item.color,
        subtotal: item.subtotal
      })),
      subtotal: this.subtotal,
      descuento: this.descuento,
      codigoPromocion: this.codigoPromocion,
      total: this.getTotal()
    };
  }
}
