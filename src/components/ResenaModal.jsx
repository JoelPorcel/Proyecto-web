import { useState } from 'react';
import { Star, X } from 'lucide-react';
import { Button } from './ui/Button';
import { ResenaRepository } from '../repositories';

export function ResenaModal({ producto, pedidoId, onClose, onSuccess }) {
  const [calificacion, setCalificacion] = useState(0);
  const [hoverCalificacion, setHoverCalificacion] = useState(0);
  const [comentario, setComentario] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const resenaRepo = new ResenaRepository();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (calificacion === 0) {
      setError('Por favor selecciona una calificación');
      return;
    }

    setLoading(true);
    try {
      await resenaRepo.crear({
        productoId: producto.id,
        pedidoId: pedidoId,
        calificacion: calificacion,
        comentario: comentario.trim() || null
      });

      if (onSuccess) onSuccess();
      onClose();
    } catch (error) {
      console.error('Error al crear reseña:', error);
      setError(error.response?.data?.detail || 'Error al enviar la calificación');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Modal */}
        <div
          className="bg-white rounded-lg shadow-xl w-full max-w-md"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b border-slate-200">
            <h3 className="text-xl font-bold text-slate-900">Calificar Producto</h3>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Producto Info */}
            <div className="flex gap-4 p-3 bg-slate-50 rounded-lg">
              <img
                src={producto.imagen}
                alt={producto.nombre}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div>
                <h4 className="font-semibold text-slate-900">{producto.nombre}</h4>
                {producto.marca && (
                  <p className="text-sm text-slate-600">{producto.marca}</p>
                )}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Calificación */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">
                ¿Cómo calificas este producto? *
              </label>
              <div className="flex gap-2 justify-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setCalificacion(star)}
                    onMouseEnter={() => setHoverCalificacion(star)}
                    onMouseLeave={() => setHoverCalificacion(0)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-10 h-10 ${
                        star <= (hoverCalificacion || calificacion)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              {calificacion > 0 && (
                <p className="text-center mt-2 text-sm text-slate-600">
                  {calificacion === 1 && 'Muy malo'}
                  {calificacion === 2 && 'Malo'}
                  {calificacion === 3 && 'Regular'}
                  {calificacion === 4 && 'Bueno'}
                  {calificacion === 5 && 'Excelente'}
                </p>
              )}
            </div>

            {/* Comentario */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Comentario (opcional)
              </label>
              <textarea
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
                rows={4}
                maxLength={1000}
                placeholder="Cuéntanos sobre tu experiencia con este producto..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent resize-none"
              />
              <p className="text-xs text-slate-500 mt-1 text-right">
                {comentario.length}/1000 caracteres
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
                disabled={loading}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="flex-1"
                disabled={loading || calificacion === 0}
              >
                {loading ? 'Enviando...' : 'Enviar Calificación'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
