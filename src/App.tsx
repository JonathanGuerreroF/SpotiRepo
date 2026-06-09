import "./App.css";
import MainSection from "./components/Sections/MainSection";
import AsideMenu from "./components/AsideMenu";
import PlaylistItem from "./pages/PlaylistItem";
import { Routes, Route } from "react-router-dom";
import Player from "./components/Sections/Player";
import Search from "./pages/Search";

function App() {
  
  // === MENSAJES DE INSPECCIÓN PARA LOCALHOST ===
  console.log(" El clon de Spotify cargó correctamente en localhost");
  console.info(" Info: TypeScript y Vite están corriendo al 100%.");
  console.error(" Error... vuelva a intentarlo oki");
  // =============================================

  return (
    <>
      <div id="app" className="relative h-screen p-2 gap-2">
        {/* Corregido usando style para evitar las advertencias de Tailwind en el editor */}
        <aside style={{ gridArea: "aside" }} className="flex-col flex overflow-y-auto">
          <AsideMenu />
        </aside>

        <main style={{ gridArea: "main" }} className="rounded-lg bg-zinc-900 overflow-y-auto">
          <Routes>
            <Route index element={<MainSection />} />
            <Route path="/playlist/:id" element={<PlaylistItem />} />
            <Route path="/search" element={<Search />} />
          </Routes>
          <slot />
        </main>

        <footer style={{ gridArea: "player" }}>
          <Player />
        </footer>
      </div>
    </>
  );
}

export default App;