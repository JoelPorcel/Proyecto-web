/**
 * Datos de prueba mientras se soluciona CORS
 * Elimina este archivo cuando el backend funcione
 */

export const MOCK_CATEGORIAS = [
  {
    id: '1',
    nombre: 'Camisetas',
    descripcion: 'Camisetas de diferentes estilos',
    imagen: 'https://via.placeholder.com/300x200?text=Camisetas',
    activa: true
  },
  {
    id: '2',
    nombre: 'Pantalones',
    descripcion: 'Pantalones casuales y formales',
    imagen: 'https://via.placeholder.com/300x200?text=Pantalones',
    activa: true
  },
  {
    id: '3',
    nombre: 'Zapatos',
    descripcion: 'Calzado para toda ocasión',
    imagen: 'https://via.placeholder.com/300x200?text=Zapatos',
    activa: true
  }
];

export const MOCK_PRODUCTOS = [
  {
    id: '1',
    nombre: 'Camiseta Básica Blanca',
    descripcion: 'Camiseta 100% algodón',
    precio: 29.99,
    precioOriginal: 39.99,
    imagen: 'https://via.placeholder.com/400x400?text=Camiseta+Blanca',
    categoriaId: '1',
    categoriaNombre: 'Camisetas',
    stock: 50,
    talla: 'M, L, XL',
    color: 'Blanco',
    marca: 'BasicWear',
    disponible: true,
    destacado: true
  },
  {
    id: '2',
    nombre: 'Pantalón Jean Azul',
    descripcion: 'Jean clásico de mezclilla',
    precio: 59.99,
    precioOriginal: 79.99,
    imagen: 'https://via.placeholder.com/400x400?text=Jean+Azul',
    categoriaId: '2',
    categoriaNombre: 'Pantalones',
    stock: 30,
    talla: '30, 32, 34',
    color: 'Azul',
    marca: 'DenimCo',
    disponible: true,
    destacado: true
  },
  {
    id: '3',
    nombre: 'Zapatillas Deportivas',
    descripcion: 'Zapatillas para running',
    precio: 89.99,
    precioOriginal: 120.00,
    imagen: 'https://via.placeholder.com/400x400?text=Zapatillas',
    categoriaId: '3',
    categoriaNombre: 'Zapatos',
    stock: 20,
    talla: '40, 41, 42, 43',
    color: 'Negro/Blanco',
    marca: 'SportMax',
    disponible: true,
    destacado: false
  },
  {
    id: '4',
    nombre: 'Camiseta Estampada',
    descripcion: 'Camiseta con diseño moderno',
    precio: 34.99,
    precioOriginal: 44.99,
    imagen: 'https://via.placeholder.com/400x400?text=Camiseta+Estampada',
    categoriaId: '1',
    categoriaNombre: 'Camisetas',
    stock: 40,
    talla: 'S, M, L',
    color: 'Multicolor',
    marca: 'TrendyStyle',
    disponible: true,
    destacado: false
  }
];
