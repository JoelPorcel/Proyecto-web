import { useState, useEffect } from 'react';
import { User, Package, Star, Edit2, Mail } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { ResenaModal } from '../components/ResenaModal';
import { useAuth } from '../context/AuthContext';
import { PedidoRepository, ResenaRepository } from '../repositories';
import { formatCurrency } from '../utils/formatters';

export default function PerfilUsuario() {
  const { user } = useAuth();
  const [tabActiva, setTabActiva] = useState('info');
  const [pedidos, setPedidos] = useState([]);
  const [resenas, setResenas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [resenaModal, setResenaModal] = useState(null);

  const pedidoRepo = new PedidoRepository();
  const resenaRepo = new ResenaRepository();

  useEffect(() => {
    if (user) {
      cargarDatos();
    }
  }, [tabActiva, user]);

  const cargarDatos = async () => {
    setLoading(true);
    try {
      if (tabActiva === 'pedidos') {
        const todosPedidos = await pedidoRepo.getAll();
        // Filtrar solo los pedidos del usuario actual
        const misPedidos = todosPedidos.filter(p => 
          p.clienteNombre && p.clienteNombre.toLowerCase().includes(user.nombre.toLowerCase())
        );
        setPedidos(misPedidos);
      } else if (tabActiva === 'resenas') {
        const misResenas = await resenaRepo.getMisResenas();
        setResenas(misResenas);
      }
    } catch (error) {
      console.error('Error al cargar datos:', error);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'info', label: 'Información Personal', icon: User },
    { id: 'pedidos', label: 'Mis Pedidos', icon: Package },
    { id: 'resenas', label: 'Mis Reseñas', icon: Star }
  ];

  const getEstadoColor = (estado) => {
    const colores = {
      pendiente: 'bg-yellow-100 text-yellow-700',
      procesando: 'bg-blue-100 text-blue-700',
      enviado: 'bg-purple-100 text-purple-700',
      entregado: 'bg-emerald-100 text-emerald-700',
      cancelado: 'bg-red-100 text-red-700'
    };
    return colores[estado] || 'bg-slate-100 text-slate-700';
  };

  const getEstadoTexto = (estado) => {
    const textos = {
      pendiente: 'Pendiente',
      procesando: 'Procesando',
      enviado: 'Enviado',
      entregado: 'Entregado',
      cancelado: 'Cancelado'
    };
    return textos[estado] || estado;
  };

  const renderEstrellas = (calificacion) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= calificacion
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-slate-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const parsePedidoItems = (itemsStr) => {
    try {
      return JSON.parse(itemsStr);
    } catch {
      return [];
    }
  };

  // Si no hay usuario, mostrar loading o redirigir
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-900 border-r-transparent mx-auto mb-4"></div>
          <p className="text-slate-600">Cargando perfil...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {user.nombre} {user.apellido}
              </h1>
              <p className="text-slate-600">@{user.username}</p>
              <div className="flex items-center gap-2 mt-2">
                <Mail className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-600">{user.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <div className="border-b border-slate-200">
            <div className="flex">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setTabActiva(tab.id)}
                    className={`flex-1 px-6 py-4 flex items-center justify-center gap-2 font-medium transition-colors ${
                      tabActiva === tab.id
                        ? 'bg-slate-50 text-slate-900 border-b-2 border-slate-900'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6">
            {/* Tab: Información Personal */}
            {tabActiva === 'info' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Nombre completo
                    </label>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-slate-900">
                        {user.nombre} {user.apellido}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Usuario
                    </label>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-slate-900">@{user.username}</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Correo electrónico
                    </label>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-slate-900">{user.email}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Button variant="outline" className="gap-2">
                    <Edit2 className="w-4 h-4" />
                    Editar perfil
                  </Button>
                </div>
              </div>
            )}

            {/* Tab: Mis Pedidos */}
            {tabActiva === 'pedidos' && (
              <div className="space-y-4">
                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-900 border-r-transparent mx-auto"></div>
                    <p className="mt-4 text-slate-600">Cargando pedidos...</p>
                  </div>
                ) : pedidos.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-600 text-lg font-medium">
                      No tienes pedidos aún
                    </p>
                    <p className="text-slate-500 text-sm mt-2">
                      Explora nuestro catálogo y realiza tu primera compra
                    </p>
                  </div>
                ) : (
                  pedidos.map((pedido) => {
                    const items = parsePedidoItems(pedido.items);
                    return (
                      <div
                        key={pedido.id}
                        className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="text-sm text-slate-600">
                              Pedido #{pedido.id}
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                              {new Date(pedido.fechaCreacion).toLocaleDateString('es-ES', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                              })}
                            </p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getEstadoColor(pedido.estado)}`}>
                            {getEstadoTexto(pedido.estado)}
                          </span>
                        </div>

                        {/* Items del pedido */}
                        <div className="space-y-2 mb-4">
                          {items.map((item, idx) => (
                            <div key={idx} className="flex gap-3 justify-between items-center">
                              <div className="flex gap-3">
                                <img
                                  src={item.imagen}
                                  alt={item.nombre}
                                  className="w-16 h-16 object-cover rounded-lg"
                                  loading="lazy"
                                />
                                <div className="flex-1">
                                  <p className="font-medium text-slate-900 text-sm">
                                    {item.nombre}
                                  </p>
                                  <p className="text-xs text-slate-500">
                                    Cantidad: {item.cantidad}
                                  </p>
                                  <p className="text-sm font-semibold text-slate-900 mt-1">
                                    {formatCurrency(item.subtotal)}
                                  </p>
                                </div>
                              </div>
                              
                              {/* Botón para calificar si está entregado */}
                              {pedido.estado === 'entregado' && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setResenaModal({ producto: item, pedidoId: pedido.id })}
                                  className="gap-1 whitespace-nowrap"
                                >
                                  <Star className="w-3 h-3" />
                                  Calificar
                                </Button>
                              )}
                            </div>
                          ))}
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t border-slate-200">
                          <span className="text-sm font-medium text-slate-700">
                            Total:
                          </span>
                          <span className="text-lg font-bold text-slate-900">
                            {formatCurrency(pedido.total)}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {/* Tab: Mis Reseñas */}
            {tabActiva === 'resenas' && (
              <div className="space-y-4">
                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-900 border-r-transparent mx-auto"></div>
                    <p className="mt-4 text-slate-600">Cargando reseñas...</p>
                  </div>
                ) : resenas.length === 0 ? (
                  <div className="text-center py-12">
                    <Star className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-600 text-lg font-medium">
                      No has calificado ningún producto
                    </p>
                    <p className="text-slate-500 text-sm mt-2">
                      Califica tus compras para ayudar a otros clientes
                    </p>
                  </div>
                ) : (
                  resenas.map((resena) => (
                    <div
                      key={resena.id}
                      className="border border-slate-200 rounded-lg p-4"
                    >
                      <div className="flex gap-4">
                        <img
                          src={resena.productoImagen}
                          alt={resena.productoNombre}
                          className="w-20 h-20 object-cover rounded-lg"
                          loading="lazy"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-slate-900">
                            {resena.productoNombre}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            {renderEstrellas(resena.calificacion)}
                            <span className="text-sm text-slate-600">
                              {new Date(resena.fechaCreacion).toLocaleDateString('es-ES')}
                            </span>
                          </div>
                          {resena.comentario && (
                            <p className="text-sm text-slate-600 mt-2">
                              "{resena.comentario}"
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal de Reseña */}
      {resenaModal && (
        <ResenaModal
          producto={resenaModal.producto}
          pedidoId={resenaModal.pedidoId}
          onClose={() => setResenaModal(null)}
          onSuccess={() => {
            cargarDatos();
            alert('✅ ¡Gracias por tu calificación!');
          }}
        />
      )}
    </div>
  );
}
