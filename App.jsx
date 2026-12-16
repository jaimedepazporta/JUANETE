import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router';
import Header from './Header';
import SearchPage from './SearchPage';
import ProductPage from './ProductPage';
import  CONFIG  from './config/config';
import { mockData } from './constants/products';

export default function App() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const cargarDatos = async () => {
      if (!CONFIG.use_server) {
        // Modo Mock Data
        setProductos(mockData.products || []);
        setCargando(false);
      } else {
        // Modo Servidor Real
        try {
          const res = await fetch(CONFIG.server_url);
          const data = await res.json();
          setProductos(data.products || []);
        } catch (error) {
          console.error("Error cargando productos del servidor:", error);
        } finally {
          setCargando(false);
        }
      }
    };
    cargarDatos();
  }, []);

  return (
    <div>
      <Header />
      {cargando ? (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <img id="myspinner" className="loading" src="/spinner.gif" alt="Cargando..." />
        </div>
      ) : (
        <Routes>
          {/* Ruta Principal */}
          <Route path="/" element={<SearchPage theproducts={productos} />} />
          
          {/* Ruta de Detalle de Producto */}
          <Route path="/products/:productId" element={<ProductPage arrayproducts={productos} />} />
          
          {/* Ruta NoMatch (404) */}
          <Route path="*" element={
            <div>
              <p id="info">Ruta no encontrada</p>
              <button id="volver" onClick={() => navigate('/')}>Volver</button>
            </div>
          } />
        </Routes>
      )}
    </div>
  );
}