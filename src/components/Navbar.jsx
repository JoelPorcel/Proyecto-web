import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, Search, LogOut, UserCircle, Shield, ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/Button';

export function Navbar({ carritoCount, onOpenCarrito }) {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-slate-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-all">
              <span className="text-white font-bold text-xl">R</span>
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">Ropafy</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-slate-600 hover:text-slate-900 font-medium transition-colors">
              Inicio
            </Link>
            <Link to="/catalogo" className="text-slate-600 hover:text-slate-900 font-medium transition-colors">
              Catálogo
            </Link>
            {isAdmin() && (
              <Link 
                to="/admin" 
                className="text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-2 transition-colors"
              >
                <Shield className="w-4 h-4" />
                Panel Admin
              </Link>
            )}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
            </Button>

            {/* Solo mostrar carrito si el usuario está autenticado Y NO es admin */}
            {isAuthenticated && !isAdmin() && (
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative"
                onClick={onOpenCarrito}
              >
                <ShoppingCart className="h-5 w-5" />
                {carritoCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {carritoCount}
                  </span>
                )}
              </Button>
            )}

            {isAuthenticated ? (
              <div className="relative">
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2"
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isAdmin() ? 'bg-emerald-100' : 'bg-slate-100'
                  }`}>
                    {isAdmin() ? (
                      <Shield className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <User className="h-4 w-4 text-slate-700" />
                    )}
                  </div>
                </Button>
                
                {/* Dropdown Menu */}
                {userMenuOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setUserMenuOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg py-2 z-20 border border-slate-200">
                      <div className="px-4 py-3 border-b border-slate-200">
                        <p className="text-sm font-semibold text-slate-900">
                          {user?.nombre} {user?.apellido}
                        </p>
                        <p className="text-xs text-slate-500">@{user?.username}</p>
                      </div>
                      
                      {isAdmin() && (
                        <button
                          className="w-full px-4 py-2 text-left text-sm hover:bg-emerald-50 flex items-center gap-2 text-emerald-600"
                          onClick={() => {
                            setUserMenuOpen(false);
                            navigate('/admin');
                          }}
                        >
                          <Shield className="h-4 w-4" />
                          Panel de Administración
                        </button>
                      )}
                      
                      {/* Ocultar "Mi Perfil" para admins */}
                      {!isAdmin() && (
                        <button
                          className="w-full px-4 py-2 text-left text-sm hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                          onClick={() => {
                            setUserMenuOpen(false);
                            navigate('/perfil');
                          }}
                        >
                          <UserCircle className="h-4 w-4" />
                          Mi Perfil
                        </button>
                      )}
                      
                      <hr className="my-2" />
                      
                      <button
                        className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                        onClick={handleLogout}
                      >
                        <LogOut className="h-4 w-4" />
                        Cerrar Sesión
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link to="/login">
                <Button size="sm">Iniciar Sesión</Button>
              </Link>
            )}

            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t">
            <Link to="/" className="block py-2 text-slate-700 hover:text-slate-900">
              Inicio
            </Link>
            <Link to="/catalogo" className="block py-2 text-slate-700 hover:text-slate-900">
              Catálogo
            </Link>
            {isAdmin() && (
              <Link to="/admin" className="block py-2 text-purple-600 hover:text-purple-700 font-medium">
                Panel Admin
              </Link>
            )}
            
            {isAuthenticated ? (
              <>
                <div className="border-t pt-2 mt-2">
                  <p className="px-2 py-1 text-sm font-semibold">{user?.nombre} {user?.apellido}</p>
                  <p className="px-2 text-xs text-slate-500">@{user?.username}</p>
                </div>
                <button
                  className="w-full text-left py-2 text-red-600 hover:bg-red-50 flex items-center gap-2 px-2"
                  onClick={() => {
                    setMenuOpen(false);
                    handleLogout();
                  }}
                >
                  <LogOut className="h-4 w-4" />
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <div className="pt-2">
                <Link to="/login">
                  <Button className="w-full">Iniciar Sesión</Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
