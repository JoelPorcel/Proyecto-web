import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Package, Layers, Users, LogOut, Star } from 'lucide-react';
import { Button } from '../components/ui/Button';
import ProductosAdmin from '../components/admin/ProductosAdmin';
import CategoriasAdmin from '../components/admin/CategoriasAdmin';
import UsuariosAdmin from '../components/admin/UsuariosAdmin';
import ResenasAdmin from '../components/admin/ResenasAdmin';

export default function Admin() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [tabActual, setTabActual] = useState('productos');

  // Proteger ruta - solo admins
  if (!isAdmin()) {
    navigate('/');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  const tabs = [
    { id: 'productos', label: 'Productos', icon: Package },
    { id: 'categorias', label: 'Categorías', icon: Layers },
    { id: 'usuarios', label: 'Usuarios', icon: Users },
    { id: 'resenas', label: 'Reseñas', icon: Star }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Panel de Administración</h1>
              <p className="text-sm text-gray-500 mt-1">
                Bienvenido, <span className="font-medium">{user?.nombre}</span>
              </p>
            </div>
            <Button 
              variant="outline" 
              onClick={handleLogout}
              className="flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex gap-1">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setTabActual(tab.id)}
                  className={`px-6 py-4 flex items-center gap-2 font-medium transition-colors border-b-2 ${
                    tabActual === tab.id
                      ? 'border-slate-900 text-slate-900'
                      : 'border-transparent text-slate-600 hover:text-slate-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {tabActual === 'productos' && <ProductosAdmin />}
        {tabActual === 'categorias' && <CategoriasAdmin />}
        {tabActual === 'usuarios' && <UsuariosAdmin />}
        {tabActual === 'resenas' && <ResenasAdmin />}
      </div>
    </div>
  );
}


