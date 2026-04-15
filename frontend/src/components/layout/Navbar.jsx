import React, { useState, useEffect } from 'react';
import { ArrowLeft, Timer, ChevronDown, CheckCircle2 } from 'lucide-react';

const Navbar = ({ competencias, activa, setActiva }) => {
  const [status, setStatus] = useState({ type: 'TIMER', value: {} });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateStatus = () => {
      if (!activa) return;

      // REEMPLAZO DE SEGURIDAD: Formato compatible con todos los navegadores para Hora Local
      const dateString = activa.fecha.replace(/-/g, '/').replace('T', ' ');
      const target = new Date(dateString).getTime();
      const now = new Date().getTime();
      const diff = target - now;
      
      const CUATRO_HORAS_MS = 4 * 60 * 60 * 1000;

      if (diff <= 0 && Math.abs(diff) < CUATRO_HORAS_MS) {
        setStatus({ type: 'LIVE' });
      } 
      else if (diff <= 0 && Math.abs(diff) >= CUATRO_HORAS_MS) {
        setStatus({ type: 'FINISHED' });
      } 
      else {
        setStatus({
          type: 'TIMER',
          value: {
            d: Math.floor(diff / (1000 * 60 * 60 * 24)),
            h: Math.floor((diff / (1000 * 60 * 60)) % 24),
            m: Math.floor((diff / 1000 / 60) % 60),
            s: Math.floor((diff / 1000) % 60)
          }
        });
      }
    };

    const interval = setInterval(updateStatus, 1000);
    updateStatus(); 
    return () => clearInterval(interval);
  }, [activa]);

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-dark/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Lado Izquierdo */}
        <a href="http://localhost:5173/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline">Web Oficial</span>
        </a>

        {/* Centro: Selector */}
        <div className="relative">
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-white/5 transition-all cursor-pointer"
          >
            <div className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--primary)' }}></div>
            <h1 className="text-sm font-bold uppercase tracking-[0.2em] text-white flex items-center gap-2">
              {activa.titulo}
              <ChevronDown size={14} className={`transition-transform duration-300 ${menuOpen ? 'rotate-180' : ''}`} />
            </h1>
          </button>

          {menuOpen && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-[#111] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-[60]">
              {competencias.map((comp) => (
                <button
                  key={comp.id}
                  onClick={() => {
                    setActiva(comp);
                    setMenuOpen(false);
                  }}
                  className="w-full px-5 py-4 text-left text-xs font-bold uppercase tracking-widest hover:bg-white/5 flex items-center justify-between group"
                >
                  <span className={activa.id === comp.id ? "text-white" : "text-slate-500 group-hover:text-slate-300"}>
                    {comp.titulo}
                  </span>
                  <div 
                    className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${activa.id === comp.id ? "opacity-100 scale-125" : "opacity-0"}`}
                    style={{ backgroundColor: comp.colores.primario }}
                  ></div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Lado Derecho: Estado Dinámico */}
        <div className="flex items-center gap-4 bg-white/5 px-5 py-2 rounded-full border border-white/10 min-w-[160px] justify-center transition-all duration-500" style={{ borderColor: status.type === 'TIMER' ? 'var(--primary-soft)' : '' }}>
          
          {status.type === 'TIMER' && (
            <div className="flex gap-2 font-mono text-sm items-center" style={{ color: 'var(--primary)' }}>
              <Timer size={14} className="text-slate-400" />
              <div className="flex items-center font-bold">
                <span>{status.value.d}d</span>
                <span className="mx-0.5 opacity-40 text-white">:</span>
                <span>{String(status.value.h).padStart(2, '0')}h</span>
                <span className="mx-0.5 opacity-40 text-white">:</span>
                <span>{String(status.value.m).padStart(2, '0')}m</span>
                <span className="mx-0.5 opacity-40 text-white">:</span>
                <span>{String(status.value.s).padStart(2, '0')}s</span>
              </div>
            </div>
          )}

          {status.type === 'LIVE' && (
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-red-500 animate-ping"></div>
              <span className="text-xs font-black uppercase tracking-tighter text-red-500">
                En Curso
              </span>
            </div>
          )}

          {status.type === 'FINISHED' && (
            <div className="flex items-center gap-2 opacity-60">
              <CheckCircle2 size={14} className="text-slate-500" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Finalizada
              </span>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;