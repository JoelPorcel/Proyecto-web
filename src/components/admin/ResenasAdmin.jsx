import { useState, useEffect } from 'react';
import { Star, Trash2, Search, User } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { ResenaRepository } from '../../repositories';

export default function ResenasAdmin() {
  const [resenas, setResenas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [filtroCalificacion, setFiltroCalificacion] = useState('todas');

  const resenaRepo = new ResenaRepository();

  useEffect(() => {
    cargarResenas();
  }, []);

  const cargarResenas = async () => {
    try {
      const data = await resenaRepo.getAll();
      setResenas(data);
    } catch (error) {
      console.error('Error:', error);
      alert('Error al cargar reseñas');
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async (id) => {
    if (!confirm('¿Estás seguro de eliminar esta reseña?')) return;
    
    try {
      await resenaRepo.eliminar(id);
      alert('✅ Reseña eliminada correctamente');
      cargarResenas();
    } catch (error) {
      alert('❌ ' + (error.message || 'Error al eliminar reseña'));
    }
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

  const resenasFiltradas = resenas.filter(r => {
    const matchBusqueda = 
      r.productoNombre?.toLowerCase().includes(busqueda.toLowerCase()) ||
      r.usuarioNombre?.toLowerCase().includes(busqueda.toLowerCase()) ||
      r.comentario?.toLowerCase().includes(busqueda.toLowerCase());
    
    const matchCalificacion = 
      filtroCalificacion === 'todas' || 
      r.calificacion === parseInt(filtroCalificacion);

    return matchBusqueda && matchCalificacion;
  });

  // Calcular estadísticas
  const stats = {
    total: resenas.length,
    promedio: resenas.length > 0 
      ? (resenas.reduce((sum, r) => sum + r.calificacion, 0) / resenas.length).toFixed(1)
      : 0,
    por_calificacion: {
      5: resenas.filter(r => r.calificacion === 5).length,
      4: resenas.filter(r => r.calificacion === 4).length,
      3: resenas.filter(r => r.calificacion === 3).length,
      2: resenas.filter(r => r.calificacion === 2).length,
      1: resenas.filter(r => r.calificacion === 1).length,
    }
  };

  if (loading) {
    return <div className="text-center py-8">Cargando reseñas...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Gestión de Reseñas</h2>
        <p className="text-slate-600 text-sm">{resenas.length} reseñas totales</p>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Star className="w-8 h-8 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Calificación Promedio</p>
              <p className="text-2xl font-bold text-slate-900">{stats.promedio} / 5</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-slate-100 rounded-lg">
              <User className="w-8 h-8 text-slate-700" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Total Reseñas</p>
              <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <p className="text-sm text-slate-600 mb-2">Distribución</p>
          <div className="space-y-1">
            {[5, 4, 3, 2, 1].map(num => (
              <div key={num} className="flex items-center gap-2 text-xs">
                <span className="w-4 text-slate-700">{num}</span>
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-yellow-400 h-full"
                    style={{ 
                      width: `${stats.total > 0 ? (stats.por_calificacion[num] / stats.total) * 100 : 0}%` 
                    }}
                  />
                </div>
                <span className="text-slate-600">{stats.por_calificacion[num]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <Search className="w-5 h-5 text-slate-400" />
            <Input
              placeholder="Buscar por producto, usuario o comentario..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="flex-1"
            />
          </div>
          
          <div className="flex gap-2">
            {['todas', '5', '4', '3', '2', '1'].map(cal => (
              <Button
                key={cal}
                size="sm"
                variant={filtroCalificacion === cal ? 'default' : 'outline'}
                onClick={() => setFiltroCalificacion(cal)}
              >
                {cal === 'todas' ? 'Todas' : `${cal} ⭐`}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Lista de reseñas */}
      <div className="space-y-4">
        {resenasFiltradas.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-slate-200">
            <Star className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600">No se encontraron reseñas</p>
          </div>
        ) : (
          resenasFiltradas.map((resena) => (
            <div
              key={resena.id}
              className="bg-white rounded-lg shadow-sm border border-slate-200 p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex gap-4">
                {/* Imagen del producto */}
                <img
                  src={resena.productoImagen}
                  alt={resena.productoNombre}
                  className="w-20 h-20 object-cover rounded-lg"
                  loading="lazy"
                />

                {/* Contenido */}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {resena.productoNombre}
                      </h3>
                      <p className="text-sm text-slate-600">
                        Por: {resena.usuarioNombre} (@{resena.usuarioUsername})
                      </p>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handleEliminar(resena.id)}
                      className="text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    {renderEstrellas(resena.calificacion)}
                    <span className="text-xs text-slate-500">
                      {new Date(resena.fechaCreacion).toLocaleDateString('es-ES', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </span>
                  </div>

                  {resena.comentario && (
                    <div className="bg-slate-50 rounded-lg p-3 mt-2">
                      <p className="text-sm text-slate-700">"{resena.comentario}"</p>
                    </div>
                  )}

                  {resena.pedidoId && (
                    <p className="text-xs text-slate-500 mt-2">
                      Pedido #{resena.pedidoId}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
