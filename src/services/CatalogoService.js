/**
 * Servicio para gestión del catálogo de productos
 */

import { CategoriaRepository } from '../repositories/CategoriaRepository.js';
import { ProductoRepository } from '../repositories/ProductoRepository.js';

export class CatalogoService {
  constructor() {
    this.categoriaRepo = new CategoriaRepository();
    this.productoRepo = new ProductoRepository();
  }

  /**
   * Obtiene el catálogo completo (categorías y productos destacados)
   */
  async getCatalogoCompleto() {
    try {
      const [categorias, productos] = await Promise.all([
        this.categoriaRepo.getAll(),
        this.productoRepo.getAll()
      ]);

      const productosDestacados = productos.filter(p => p.destacado);

      return {
        categorias: categorias.filter(c => c.activa),
        productosDestacados,
        totalProductos: productos.length
      };
    } catch (error) {
      console.error('Error al obtener catálogo:', error);
      throw error;
    }
  }

  /**
   * Obtiene productos por categoría
   */
  async getProductosPorCategoria(categoriaId) {
    try {
      const [categoria, productos] = await Promise.all([
        this.categoriaRepo.getById(categoriaId),
        this.productoRepo.getByCategory(categoriaId)
      ]);

      return {
        categoria,
        productos: productos.filter(p => p.disponible)
      };
    } catch (error) {
      console.error('Error al obtener productos por categoría:', error);
      throw error;
    }
  }

  /**
   * Busca productos
   */
  async buscarProductos(termino) {
    try {
      const resultados = await this.productoRepo.search(termino);
      return resultados.filter(p => p.disponible);
    } catch (error) {
      console.error('Error al buscar productos:', error);
      throw error;
    }
  }

  /**
   * Obtiene detalles de un producto
   */
  async getDetalleProducto(productoId) {
    try {
      return await this.productoRepo.getById(productoId);
    } catch (error) {
      console.error('Error al obtener detalle del producto:', error);
      throw error;
    }
  }
}
