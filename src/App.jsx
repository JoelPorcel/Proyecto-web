import { useState, useEffect, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { CarritoDrawer } from './components/CarritoDrawer';
import Home from './pages/Home';
import Catalogo from './pages/Catalogo';
import Login from './pages/Login';
import Register from './pages/Register';
import Admin from './pages/Admin';
import ProductoDetalle from './pages/ProductoDetalle';
import Perfil from './pages/Perfil';
import { CarritoService } from './services/CarritoService';

function App() {
  const carritoService = useMemo(() => new CarritoService(), []);
  const [carrito, setCarrito] = useState(carritoService.getCarrito());
  const [carritoDrawerOpen, setCarritoDrawerOpen] = useState(false);
  const [updateCounter, setUpdateCounter] = useState(0);

  // Función para forzar actualización
  const actualizarCarrito = () => {
    const nuevoCarrito = carritoService.getCarrito();
    setCarrito(nuevoCarrito);
    setUpdateCounter(prev => prev + 1);
  };

  // No usar interval automático, actualizar solo cuando sea necesario
  useEffect(() => {
    // Cargar carrito inicial
    setCarrito(carritoService.getCarrito());
  }, [carritoService]);

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Navbar
            carritoCount={carrito.getCantidadTotal()}
            onOpenCarrito={() => {
              actualizarCarrito();
              setCarritoDrawerOpen(true);
            }}
          />

          <CarritoDrawer
            key={updateCounter}
            isOpen={carritoDrawerOpen}
            onClose={() => setCarritoDrawerOpen(false)}
            carrito={carrito}
            onUpdateCantidad={(id, cant, t, c) => {
              carritoService.actualizarCantidad(id, cant, t, c);
              actualizarCarrito();
            }}
            onRemoveItem={(id, t, c) => {
              carritoService.eliminarProducto(id, t, c);
              actualizarCarrito();
            }}
            onCheckout={() => {
              setCarritoDrawerOpen(false);
              window.location.href = '/checkout';
            }}
          />

          <Routes>
            <Route path="/" element={<Home carritoService={carritoService} />} />
            <Route path="/catalogo" element={<Catalogo carritoService={carritoService} />} />
            <Route path="/producto/:id" element={<ProductoDetalle carritoService={carritoService} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/perfil" element={<Perfil />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
