import "./App.css";
import MainSection from "./components/Sections/MainSection";
import AsideMenu from "./components/AsideMenu";
import PlaylistItem from "./pages/PlaylistItem";
import { Routes, Route } from "react-router-dom";
import Player from "./components/Sections/Player";
import Search from "./pages/Search";

function App() {
  
  // === MENSAJES DE INSPECCIÓN AL CARGAR ===
  console.log(" -spoti- cargó");
  console.info(" Info: Todo jala al 100%.");

  // FUNCIÓN QUE DETONA EL ERROR EN CONSOLA AL HACER CLIC
  const manejarClickError = () => {
    console.error(" Error... vuelva a intentarlo oki");
  };

  return (
    <>
      {/* BOTÓN DISCRETO PARA DETONAR EL ERROR AL HACER CLIC */}
      <button 
        onClick={manejarClickError}
        className="absolute top-4 right-4 z-50 bg-red-600 hover:bg-red-700 text-white font-medium text-xs px-3 py-1.5 rounded transition-colors shadow-lg"
      >
        Error
      </button>

      <div id="app" className="relative h-screen p-2 gap-2">
        {/* Lado izquierdo: Menú de navegación y biblioteca */}
        <aside style={{ gridArea: "aside" }} className="flex-col flex overflow-y-auto">
          <AsideMenu />
        </aside>

        {/* Sección principal: Contenido dinámico según la ruta */}
        <main style={{ gridArea: "main" }} className="rounded-lg bg-zinc-900 overflow-y-auto">
          <Routes>
            <Route index element={<MainSection />} />
            <Route path="/playlist/:id" element={<PlaylistItem />} />
            <Route path="/search" element={<Search />} />
          </Routes>
        </main>

        {/* Barra inferior: Reproductor de música */}
        <footer style={{ gridArea: "player" }}>
          <Player />
        </footer>
      </div>
    </>
  );
}

export default App;