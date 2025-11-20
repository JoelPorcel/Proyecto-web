import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Plus, Minus } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { formatCurrency } from '../utils/formatters';
import { ProductoRepository } from '../repositories/ProductoRepository';
import { useAuth } from '../context/AuthContext';

export default function ProductoDetalle({ carritoService }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin } = useAuth();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cantidad, setCantidad] = useState(1);
  const [tallaSeleccionada, setTallaSeleccionada] = useState('');
  const [colorSeleccionado, setColorSeleccionado] = useState('');

  const productoRepo = new ProductoRepository();

  useEffect(() => {
    cargarProducto();
  }, [id]);

  const cargarProducto = async () => {
    try {
      setLoading(true);
      const data = await productoRepo.getById(id);
      setProducto(data);
      
      // Seleccionar primera talla y primer color por defecto
      if (data.tallas && data.tallas.length > 0) {
        setTallaSeleccionada(data.tallas[0]);
      }
      if (data.colores && data.colores.length > 0) {
        setColorSeleccionado(data.colores[0]);
      }
    } catch (error) {
      console.error('Error al cargar producto:', error);
      alert('Error al cargar el producto');
    } finally {
      setLoading(false);
    }
  };

  const handleAgregarCarrito = () => {
    if (!producto) return;

    // Si no está autenticado, redirigir a login
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    // Si es admin, no permitir agregar al carrito
    if (isAdmin()) {
      alert('❌ Los administradores no pueden realizar compras');
      return;
    }

    try {
      carritoService.agregarProducto(
        producto,
        cantidad,
        tallaSeleccionada,
        colorSeleccionado
      );
      alert(`✅ ${producto.nombre} agregado al carrito`);
    } catch (error) {
      alert(error.message || 'Error al agregar al carrito');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-12">Cargando producto...</div>
      </div>
    );
  }

  if (!producto) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-12">
          <p className="text-xl text-gray-600 mb-4">Producto no encontrado</p>
          <Button onClick={() => navigate('/catalogo')}>
            Volver al catálogo
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Botón volver */}
      <Button
        variant="ghost"
        className="mb-6"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </Button>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Imagen del producto */}
        <div className="space-y-4">
          <div className="aspect-square rounded-lg overflow-hidden bg-slate-100 shadow-lg">
            <img
              src={producto.imagen || '/placeholder-product.jpg'}
              alt={producto.nombre}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Información del producto */}
        <div className="space-y-6">
          {/* Título y precio */}
          <div>
            <h1 className="text-3xl font-bold mb-2 text-slate-900">{producto.nombre}</h1>
            {producto.marca && (
              <p className="text-slate-500 mb-4 text-sm">Marca: {producto.marca}</p>
            )}
            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-3xl font-bold text-slate-900">
                {formatCurrency(producto.precio)}
              </span>
              {producto.precioOriginal && producto.precioOriginal > producto.precio && (
                <span className="text-lg text-slate-400 line-through">
                  {formatCurrency(producto.precioOriginal)}
                </span>
              )}
            </div>
          </div>

          {/* Descripción */}
          <div className="border-t border-b border-slate-200 py-4">
            <h3 className="font-semibold text-base mb-2 text-slate-900">Descripción</h3>
            <p className="text-slate-600 leading-relaxed text-sm">{producto.descripcion}</p>
          </div>

          {/* Categoría */}
          {producto.categoriaNombre && (
            <div>
              <span className="inline-block px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">
                {producto.categoriaNombre}
              </span>
            </div>
          )}

          {/* Tallas */}
          {producto.tallas && producto.tallas.length > 0 && (
            <div>
              <label className="block font-semibold mb-3 text-sm text-slate-900">Selecciona tu talla</label>
              <div className="flex flex-wrap gap-2">
                {producto.tallas.map((talla, index) => (
                  <Button
                    key={index}
                    size="sm"
                    variant={tallaSeleccionada === talla ? 'default' : 'outline'}
                    onClick={() => setTallaSeleccionada(talla)}
                    className="min-w-[60px]"
                  >
                    {talla}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Colores */}
          {producto.colores && producto.colores.length > 0 && (
            <div>
              <label className="block font-semibold mb-3 text-sm text-slate-900">Selecciona tu color</label>
              <div className="flex flex-wrap gap-2">
                {producto.colores.map((color, index) => (
                  <Button
                    key={index}
                    size="sm"
                    variant={colorSeleccionado === color ? 'default' : 'outline'}
                    onClick={() => setColorSeleccionado(color)}
                    className="min-w-[80px]"
                  >
                    {color}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Stock */}
          <div className="bg-slate-50 rounded-lg p-3">
            <p className="text-sm text-slate-600">
              {producto.stock > 0 ? (
                <span className="text-emerald-600 font-medium">
                  ✓ En stock ({producto.stock} disponibles)
                </span>
              ) : (
                <span className="text-red-600 font-medium">✗ Sin stock</span>
              )}
            </p>
          </div>

          {/* Cantidad - Solo para usuarios no admin */}
          {!isAdmin() && (
            <div>
              <label className="block font-semibold mb-2 text-sm text-slate-900">Cantidad</label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                  disabled={cantidad <= 1}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="text-lg font-semibold w-12 text-center text-slate-900">
                  {cantidad}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCantidad(Math.min(producto.stock, cantidad + 1))}
                  disabled={cantidad >= producto.stock}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Botón agregar al carrito - Solo para usuarios no admin */}
          {!isAdmin() && (
            <Button
              className="w-full py-5 text-base font-semibold"
              onClick={handleAgregarCarrito}
              disabled={!producto.disponible || producto.stock === 0}
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              {!isAuthenticated 
                ? 'Iniciar Sesión' 
                : 'Agregar al Carrito'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
