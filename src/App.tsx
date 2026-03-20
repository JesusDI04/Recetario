import { useState } from 'react';
import './App.css';

interface Receta {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strInstructions: string;
  strCategory: string;
}

function App() {
  const [busqueda, setBusqueda] = useState<string>('');
  const [recetas, setRecetas] = useState<Receta[]>([]);
  const [cargando, setCargando] = useState<boolean>(false);

  const [seleccionada, setSeleccionada] = useState<Receta | null>(null);

  const buscarRecetas = async () => {
    if (!busqueda.trim()) return;
    
    setCargando(true);
    try {
      
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${busqueda}`);
      const data = await response.json();
      setRecetas(data.meals || []);
    } catch (error) {
      console.error("Error:", error);
      setRecetas([]);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>🍳 Buscador de Recetas </h1>
        <div className="search-box">
          <input
            type="text"
            placeholder="Busca un ingrediente (ej: chicken)..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && buscarRecetas()}
          />
          <button onClick={buscarRecetas} disabled={cargando}>
            {cargando ? 'Buscando...' : 'Buscar'}
          </button>
        </div>
      </header>

      
      <main className="recetas-grid">
        {recetas.map((receta) => (
          <div key={receta.idMeal} className="card">
            <div className="card-image">
              <img src={receta.strMealThumb} alt={receta.strMeal} />
            </div>
            <div className="card-content">
              <h3>{receta.strMeal}</h3>
              <button className="btn-ver" onClick={() => setSeleccionada(receta)}>
                Ver Detalles
              </button>
            </div>
          </div>
        ))}
      </main>

      
      {seleccionada && (
        <div className="modal-overlay" onClick={() => setSeleccionada(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={seleccionada.strMealThumb} alt={seleccionada.strMeal} />
            <h2>{seleccionada.strMeal}</h2>
            <p className="instrucciones">{seleccionada.strInstructions}</p>
            <button className="close-btn" onClick={() => setSeleccionada(null)}>
              ×
            </button>
          </div>
        </div>
      )}


      
      {!cargando && recetas.length === 0 && busqueda !== "" && (
        <p className="no-results">No encontramos recetas con "{busqueda}". Prueba con otra cosa.</p>
      )}
    </div>
  );
}

export default App;
