import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/ProductCard';
import { CatalogoService } from '../services/CatalogoService';

export default function Catalogo({ carritoService }) {
  const navigate = useNavigate();
  const catalogoService = new CatalogoService();

  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoria, setSelectedCategoria] = useState(null);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const data = await catalogoService.getCatalogoCompleto();
      setCategorias(data.categorias);
      setProductos(await catalogoService.buscarProductos(''));
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    setLoading(true);
    try {
      const resultados = await catalogoService.buscarProductos(searchTerm);
      setProductos(resultados);
    } catch (error) {
      console.error('Error en búsqueda:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoriaFilter = async (categoriaId) => {
    setSelectedCategoria(categoriaId);
    setLoading(true);
    try {
      if (categoriaId) {
        const data = await catalogoService.getProductosPorCategoria(categoriaId);
        setProductos(data.productos);
      } else {
        const resultados = await catalogoService.buscarProductos('');
        setProductos(resultados);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (producto) => {
    try {
      console.log('📦 Agregando producto:', producto);
      carritoService.agregarProducto(producto);
      const carritoActual = carritoService.getCarrito();
      console.log('🛒 Carrito actualizado:', carritoActual);
      console.log('📊 Items en carrito:', carritoActual.items.length);
      alert(`✅ Producto agregado al carrito\nTotal items: ${carritoActual.getCantidadTotal()}`);
    } catch (error) {
      console.error('❌ Error al agregar:', error);
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-white py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6 text-slate-900">Catálogo de Productos</h1>

        {/* Search Bar */}
        <div className="mb-6 flex gap-3">
          <div className="flex-1 flex gap-2">
            <Input
              type="text"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1"
            />
            <Button onClick={handleSearch} size="default">
              <Search className="h-4 w-4 mr-2" />
              Buscar
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="h-4 w-4 text-slate-600" />
            <span className="font-medium text-sm text-slate-700">Filtrar por categoría</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={selectedCategoria === null ? "default" : "outline"}
              onClick={() => handleCategoriaFilter(null)}
            >
              Todas
            </Button>
            {categorias.map((categoria) => (
              <Button
                size="sm"
                key={categoria.id}
                variant={selectedCategoria === categoria.id ? "default" : "outline"}
                onClick={() => handleCategoriaFilter(categoria.id)}
              >
                {categoria.nombre}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-16">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-slate-900 border-r-transparent"></div>
            <p className="mt-4 text-slate-600">Cargando productos...</p>
          </div>
        ) : productos.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-slate-500">No se encontraron productos</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {productos.map((producto) => (
              <ProductCard
                key={producto.id}
                producto={producto}
                onAddToCart={() => handleAddToCart(producto)}
                onViewDetails={() => navigate(`/producto/${producto.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
