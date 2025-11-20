import { useState, useEffect } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { ProductoRepository } from '../../repositories';

export default function ProductoModal({ producto, categorias, onClose, onGuardar }) {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    precioOriginal: '',
    imagen: '',
    categoriaId: '',
    stock: '',
    tallas: [],
    colores: [],
    marca: '',
    disponible: true,
    destacado: false
  });
  const [nuevaTalla, setNuevaTalla] = useState('');
  const [nuevoColor, setNuevoColor] = useState('');
  const [loading, setLoading] = useState(false);

  const productoRepo = new ProductoRepository();

  useEffect(() => {
    if (producto) {
      setFormData({
        nombre: producto.nombre || '',
        descripcion: producto.descripcion || '',
        precio: producto.precio || '',
        precioOriginal: producto.precioOriginal || '',
        imagen: producto.imagen || '',
        categoriaId: producto.categoriaId || '',
        stock: producto.stock || '',
        tallas: producto.tallas || [],
        colores: producto.colores || [],
        marca: producto.marca || '',
        disponible: producto.disponible !== undefined ? producto.disponible : true,
        destacado: producto.destacado || false
      });
    }
  }, [producto]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const datos = {
        ...formData,
        precio: parseFloat(formData.precio),
        precioOriginal: formData.precioOriginal ? parseFloat(formData.precioOriginal) : null,
        categoriaId: parseInt(formData.categoriaId),
        stock: parseInt(formData.stock)
      };

      console.log('🔐 Token almacenado:', localStorage.getItem('token'));
      console.log('📤 Enviando datos:', datos);

      if (producto) {
        await productoRepo.update(producto.id, datos);
        alert('Producto actualizado correctamente');
      } else {
        await productoRepo.create(datos);
        alert('Producto creado correctamente');
      }
      
      onGuardar();
    } catch (error) {
      console.error('❌ Error completo:', error);
      alert(`Error al guardar producto: ${error.message || 'Error desconocido'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h3 className="text-xl font-bold">
            {producto ? 'Editar Producto' : 'Nuevo Producto'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre *
              </label>
              <Input
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                placeholder="Nombre del producto"
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descripción
              </label>
              <textarea
                name="descripcion"
                value={formData.descripcion}
                onChange={handleChange}
                rows={3}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Descripción del producto"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Precio *
              </label>
              <Input
                type="number"
                name="precio"
                value={formData.precio}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                placeholder="299.00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Precio Original
              </label>
              <Input
                type="number"
                name="precioOriginal"
                value={formData.precioOriginal}
                onChange={handleChange}
                min="0"
                step="0.01"
                placeholder="399.00"
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                URL de Imagen *
              </label>
              <Input
                name="imagen"
                value={formData.imagen}
                onChange={handleChange}
                required
                placeholder="https://..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Categoría *
              </label>
              <select
                name="categoriaId"
                value={formData.categoriaId}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Seleccionar...</option>
                {categorias.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock *
              </label>
              <Input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                required
                min="0"
                placeholder="50"
              />
            </div>

            {/* Tallas */}
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tallas Disponibles
              </label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={nuevaTalla}
                  onChange={(e) => setNuevaTalla(e.target.value)}
                  placeholder="Ej: S, M, L, XL, 28, 30..."
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      if (nuevaTalla.trim() && !formData.tallas.includes(nuevaTalla.trim())) {
                        setFormData({
                          ...formData,
                          tallas: [...formData.tallas, nuevaTalla.trim()]
                        });
                        setNuevaTalla('');
                      }
                    }
                  }}
                />
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    if (nuevaTalla.trim() && !formData.tallas.includes(nuevaTalla.trim())) {
                      setFormData({
                        ...formData,
                        tallas: [...formData.tallas, nuevaTalla.trim()]
                      });
                      setNuevaTalla('');
                    }
                  }}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.tallas.map((talla, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                  >
                    {talla}
                    <button
                      type="button"
                      onClick={() => {
                        setFormData({
                          ...formData,
                          tallas: formData.tallas.filter((_, i) => i !== index)
                        });
                      }}
                      className="hover:text-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Colores */}
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Colores Disponibles
              </label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={nuevoColor}
                  onChange={(e) => setNuevoColor(e.target.value)}
                  placeholder="Ej: Rojo, Azul, Negro..."
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      if (nuevoColor.trim() && !formData.colores.includes(nuevoColor.trim())) {
                        setFormData({
                          ...formData,
                          colores: [...formData.colores, nuevoColor.trim()]
                        });
                        setNuevoColor('');
                      }
                    }
                  }}
                />
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    if (nuevoColor.trim() && !formData.colores.includes(nuevoColor.trim())) {
                      setFormData({
                        ...formData,
                        colores: [...formData.colores, nuevoColor.trim()]
                      });
                      setNuevoColor('');
                    }
                  }}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.colores.map((color, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                  >
                    {color}
                    <button
                      type="button"
                      onClick={() => {
                        setFormData({
                          ...formData,
                          colores: formData.colores.filter((_, i) => i !== index)
                        });
                      }}
                      className="hover:text-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Marca
              </label>
              <Input
                name="marca"
                value={formData.marca}
                onChange={handleChange}
                placeholder="Nike, Adidas..."
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                name="disponible"
                checked={formData.disponible}
                onChange={handleChange}
                className="w-4 h-4 text-purple-600 rounded"
              />
              <label className="ml-2 text-sm text-gray-700">
                Disponible
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                name="destacado"
                checked={formData.destacado}
                onChange={handleChange}
                className="w-4 h-4 text-purple-600 rounded"
              />
              <label className="ml-2 text-sm text-gray-700">
                Destacado
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Guardando...' : 'Guardar'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
