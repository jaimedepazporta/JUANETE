import { useState } from 'react';
import Header from './Header';
import Resultados from './Resultados';
import  CONFIG  from './config/config';
import { mockData } from './constants/mock';

export default function App() {
  const [lat, setLat] = useState(CONFIG.default_lat);
  const [lon, setLon] = useState(CONFIG.default_lon);
  const [clima, setClima] = useState(null);
  const [error, setError] = useState(null);

  const handleBuscar = async () => {
    setError(null);
    setClima(null);

    if (!CONFIG.use_server) {
      setClima(mockData);
    } else {
      const url = `${CONFIG.server_url}?key=${CONFIG.api_key}&q=${lat},${lon}&days=${CONFIG.num_items_query}&aqi=no&alerts=no`;
      try {
        const res = await fetch(url);
        const data = await res.json();
        if (res.status === 200) {
          setClima(data);
        } else {
          setError({ status: res.status, message: data.error?.message });
        }
      } catch (err) {
        setError({ status: 'Error', message: 'Fallo de red' });
      }
    }
  };

  return (
    <div>
      <Header />
      <h2 id="titulo">El tiempo</h2>
      
      <div>
        <input id="latitud" value={lat} onChange={(e) => setLat(e.target.value)} />
        <input id="longitud" value={lon} onChange={(e) => setLon(e.target.value)} />
        <button id="buscar" onClick={handleBuscar}>Buscar</button>
      </div>

      {error && (
        <div id="error">
          <h2>Error</h2>
          <p>Descripción: Obtenido error al llamar al API. Código {error.status}</p>
          <p>Mensaje del servidor: {error.message}</p>
        </div>
      )}

      {!error && clima && <Resultados datos={clima} numitems={CONFIG.num_items_show} />}
    </div>
  );
}
