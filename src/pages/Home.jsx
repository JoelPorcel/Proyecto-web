import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShoppingBag, TrendingUp, Shield, Truck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/ProductCard';
import { CatalogoService } from '../services/CatalogoService';

export default function Home({ carritoService }) {
  const navigate = useNavigate();
  const catalogoService = new CatalogoService();

  const [categorias, setCategorias] = useState([]);
  const [productosDestacados, setProductosDestacados] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const data = await catalogoService.getCatalogoCompleto();
      setCategorias(data.categorias.slice(0, 4));
      setProductosDestacados(data.productosDestacados.slice(0, 4));
    } catch (error) {
      console.error('Error al cargar datos:', error);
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
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-20 overflow-hidden">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight tracking-tight">
              Moda de <span className="text-emerald-400">Calidad</span>
            </h1>
            <p className="text-xl mb-8 text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Descubre colecciones exclusivas de ropa premium. Estilo sofisticado para cada ocasión con envío gratis en todas tus compras.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/catalogo">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
                  Ver Catálogo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 text-white rounded-xl mb-4 group-hover:scale-105 transition-transform">
                <Truck className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-slate-900">Envío Gratis</h3>
              <p className="text-slate-600 text-sm">En compras mayores a $500</p>
            </div>
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 text-white rounded-xl mb-4 group-hover:scale-105 transition-transform">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-slate-900">Compra Segura</h3>
              <p className="text-slate-600 text-sm">Protección de datos garantizada</p>
            </div>
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 text-white rounded-xl mb-4 group-hover:scale-105 transition-transform">
                <TrendingUp className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-slate-900">Mejor Calidad</h3>
              <p className="text-slate-600 text-sm">Productos premium seleccionados</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categorías */}
      {categorias.length > 0 && (
        <section className="py-16 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-1">Compra por Categoría</h2>
                <p className="text-slate-600">Explora nuestras colecciones</p>
              </div>
              <Link to="/catalogo">
                <Button variant="ghost" className="gap-2">Ver todas <ArrowRight className="h-4 w-4" /></Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {categorias.map((categoria) => (
                <Link 
                  key={categoria.id} 
                  to={`/catalogo`}
                  className="group"
                >
                  <div className="aspect-square rounded-lg overflow-hidden bg-slate-200 mb-3 shadow-sm hover:shadow-md transition-all duration-300 relative">
                    <img
                      src={categoria.imagen || '/placeholder-category.jpg'}
                      alt={categoria.nombre}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <p className="text-xs text-slate-200">{categoria.descripcion || 'Ver productos'}</p>
                    </div>
                  </div>
                  <h3 className="font-semibold text-center text-slate-900 group-hover:text-emerald-600 transition-colors text-sm">
                    {categoria.nombre}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Productos Destacados */}
      {productosDestacados.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-1">Productos Destacados</h2>
                <p className="text-slate-600">Lo mejor de nuestra colección</p>
              </div>
              <Link to="/catalogo">
                <Button variant="ghost" className="gap-2">Ver todos <ArrowRight className="h-4 w-4" /></Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {productosDestacados.map((producto) => (
                <ProductCard
                  key={producto.id}
                  producto={producto}
                  onAddToCart={() => handleAddToCart(producto)}
                  onViewDetails={() => navigate(`/producto/${producto.id}`)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <ShoppingBag className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">¿Listo para renovar tu guardarropa?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Explora nuestra colección completa y encuentra tu estilo perfecto
          </p>
          <Link to="/catalogo">
            <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
              Ir al Catálogo
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
