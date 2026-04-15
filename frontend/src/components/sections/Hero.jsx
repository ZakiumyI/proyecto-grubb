import React from 'react';
import { Play, FileText, Calendar, MapPin } from 'lucide-react';

const Hero = ({ activa }) => {
  if (!activa) return null;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* 1. Fondo Dinámico con Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={activa.multimedia.imagen_fondo} 
          alt={activa.titulo}
          className="w-full h-full object-cover opacity-40 scale-105 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/80 to-dark"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* 2. Lado Izquierdo: Textos y Acciones */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div 
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm"
              style={{ color: 'var(--primary)' }}
            >
              <Calendar size={14} />
              <span className="text-[10px] font-black uppercase tracking-widest">
                Edición 2026
              </span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black text-white leading-none uppercase italic tracking-tighter">
              {activa.titulo}
            </h1>
            
            <p className="text-slate-400 text-lg max-w-xl leading-relaxed">
              {activa.descripcion}
            </p>
          </div>

          {/* Información Rápida */}
          <div className="flex flex-wrap gap-6 border-y border-white/5 py-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white/5" style={{ color: 'var(--primary)' }}>
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-bold">Ubicación</p>
                <p className="text-sm font-bold text-white">{activa.ubicacion}</p>
              </div>
            </div>
            {/* Aquí puedes añadir más info como capacidad de equipo */}
          </div>

          {/* Botones de Acción */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              className="px-8 py-4 rounded-2xl flex items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95 font-black uppercase tracking-widest text-xs"
              style={{ backgroundColor: 'var(--primary)', color: '#000' }}
            >
              <Play size={18} fill="currentColor" />
              Ver Teaser
            </button>
            
            <a 
              href={activa.multimedia.pdf_reglas}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 text-white flex items-center justify-center gap-3 transition-all hover:bg-white/10 font-black uppercase tracking-widest text-xs"
            >
              <FileText size={18} />
              Reglamento
            </a>
          </div>
        </div>

        {/* 3. Lado Derecho: Visual / Multimedia */}
        <div className="relative group">
          <div 
            className="absolute -inset-4 rounded-[2rem] blur-3xl opacity-20 transition-all duration-500 group-hover:opacity-40"
            style={{ backgroundColor: 'var(--primary)' }}
          ></div>
          <div className="relative aspect-video lg:aspect-square rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
            <img 
              src={activa.multimedia.imagenes[0]} 
              alt="Preview"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;