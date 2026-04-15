import { useState, useEffect } from "react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import { fetchCompetencias } from "./services/api";
import Schedule from "./components/sections/Schedule";
import TeamsGrid from "./components/sections/TournamentArena";
import Registration from "./components/sections/Registration";
import FAQ from "./components/sections/FAQ";
import Footer from "./components/layout/Footer";
import ContactoSection from "./components/sections/ContactoSection";

function App() {
  const [competencias, setCompetencias] = useState([]);
  const [activa, setActiva] = useState(null);

  useEffect(() => {
    const load = async () => {
      const data = await fetchCompetencias();
      setCompetencias(data);
      if (data.length > 0) setActiva(data[0]); 
    };
    load();
  }, []);

  useEffect(() => {
    if (activa) {
      document.documentElement.style.setProperty('--primary', activa.colores.primario);
      document.documentElement.style.setProperty('--primary-soft', activa.colores.secundario);
    }
  }, [activa]);

  if (!activa) return <div className="bg-dark min-h-screen flex items-center justify-center text-white font-black tracking-widest uppercase">Cargando competencias...</div>;

  return (
    <div className="min-h-screen bg-[#020617] transition-all duration-700">
      {/* Navbar con selector de competencia */}
      <Navbar 
        competencias={competencias} 
        activa={activa} 
        setActiva={setActiva} 
      />
      
      {/* 2. El Hero ahora maneja su propio espaciado y estructura */}
      <main>
        <Hero activa={activa} />
        
        <section className="max-w-7xl mx-auto px-6 py-20 text-white">
            <Schedule activa={activa} />
            <TeamsGrid activa={activa} />
            <Registration activa={activa} />
            <FAQ activa={activa} />
            <ContactoSection activa={activa} />
            <Footer activa={activa} />
        </section>
      </main>
    </div>
  );
}

export default App;