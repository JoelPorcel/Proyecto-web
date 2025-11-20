import React, { memo } from 'react';
import { ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardFooter } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { formatCurrency } from '../utils/formatters';
import { useAuth } from '../context/AuthContext';

const ProductCard = memo(({ producto, onAddToCart, onViewDetails }) => {
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin } = useAuth();

  const handleAddToCart = () => {
    // Si no está autenticado, redirigir a login
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    // Si es admin, no permitir agregar al carrito
    if (isAdmin()) {
      alert('Los administradores no pueden realizar compras');
      return;
    }

    // Usuario normal autenticado: agregar al carrito
    onAddToCart();
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer group bg-white">
      <div onClick={onViewDetails}>
        <div className="aspect-square overflow-hidden bg-slate-100 relative">
          <img
            src={producto.imagen || '/placeholder-product.jpg'}
            alt={producto.nombre}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-base mb-1 line-clamp-1 text-slate-900">{producto.nombre}</h3>
          <p className="text-xs text-slate-500 mb-3">{producto.categoriaNombre}</p>
          
          <div className="flex items-baseline justify-between">
            <div className="text-xl font-bold text-slate-900">
              {formatCurrency(producto.precio)}
            </div>
            {producto.tieneDescuento() && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-400 line-through">
                  {formatCurrency(producto.precioOriginal)}
                </span>
                <Badge variant="destructive" className="text-xs">
                  -{producto.getDescuento()}%
                </Badge>
              </div>
            )}
          </div>

          {!producto.hayStock() && (
            <Badge variant="secondary" className="mt-2 text-xs">
              Agotado
            </Badge>
          )}
        </CardContent>
      </div>
      
      {/* Solo mostrar botón de compra si NO es admin */}
      {!isAdmin() && (
        <CardFooter className="p-4 pt-0">
          <Button 
            className="w-full text-sm" 
            onClick={handleAddToCart}
            disabled={!producto || !producto.id || !producto.hayStock()}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {!isAuthenticated 
              ? 'Iniciar Sesión' 
              : (!producto || !producto.id ? 'Cargando...' : 'Agregar')}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
});

ProductCard.displayName = 'ProductCard';

export { ProductCard };
