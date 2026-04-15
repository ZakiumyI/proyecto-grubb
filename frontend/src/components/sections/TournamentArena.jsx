import React, { useState, useEffect } from 'react';
import { Trophy, X, Shield, Bot, Users, School, MapPin, Clock } from 'lucide-react';

const TournamentArena = ({ activa }) => {
  const [selectedEquipo, setSelectedEquipo] = useState(null);
  const [llaveIndex, setLlaveIndex] = useState(0);

  // EFECTO CRÍTICO: Resetear el índice al cambiar de competencia en el Nav
  useEffect(() => {
    setLlaveIndex(0);
  }, [activa?.id]);

  const llaves = activa?.llaves || [];
  
  // VALIDACIÓN DE SEGURIDAD: Si no hay llaves o el índice es inválido
  const llaveActual = llaves[llaveIndex] || null;
  
  const getEquipoData = (id) => activa?.equipos?.find(e => e.id === id);

  if (!activa || !llaveActual) {
    return (
      <div className="py-20 text-center text-slate-500 font-black uppercase italic tracking-widest opacity-20">
        Esperando configuración de llaves...
      </div>
    );
  }

  // Dividimos los slots de la llave actual de forma segura
  const slots = llaveActual.slots || [];
  const half = Math.ceil(slots.length / 2);
  const slotsLeft = slots.slice(0, half);
  const slotsRight = slots.slice(half);

  const renderSlot = (slotId, sIdx, side) => {
    const equipo = slotId ? getEquipoData(slotId) : null;
    return (
      <div 
        key={sIdx}
        onClick={() => equipo && setSelectedEquipo(equipo)}
        className={`group h-24 bg-dark/60 rounded-[2rem] border-2 flex items-center px-6 transition-all duration-300 ${
          equipo 
          ? 'border-white/10 cursor-pointer hover:border-primary shadow-xl hover:-translate-y-1' 
          : 'border-dashed border-white/5 opacity-30'
        }`}
      >
        <div className={`flex justify-between items-center w-full ${side === 'right' ? 'flex-row-reverse text-right' : ''}`}>
          <div>
            <span className="text-[10px] font-black uppercase text-slate-600 block mb-1">
              Slot {side === 'left' ? 'A' : 'B'}{sIdx + 1}
            </span>
            <span className={`font-black uppercase italic text-lg tracking-tighter ${equipo ? 'text-white' : 'text-slate-700'}`}>
              {equipo ? equipo.nombre : 'Por Definir'}
            </span>
          </div>
          {equipo && (
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <Bot size={20} />
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <section className="py-24 relative flex flex-col items-center overflow-hidden">
      
      {/* 1. SELECTOR DE LLAVES */}
      <div className="w-full max-w-4xl px-6 mb-16 relative z-10">
        <div className="flex flex-col items-center mb-8 text-center">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-2">Arena de Combate</span>
          <h2 className="text-4xl font-black uppercase italic text-white tracking-tighter">
            Fase de <span style={{ color: 'var(--primary)' }}>Grupos</span>
          </h2>
        </div>

        {llaves.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2 p-2 bg-slate-950 border border-white/10 rounded-2xl shadow-inner">
            {llaves.map((llave, idx) => (
              <button
                key={idx}
                onClick={() => setLlaveIndex(idx)}
                className={`px-6 py-2.5 rounded-xl font-black uppercase italic text-xs transition-all cursor-pointer ${
                  llaveIndex === idx 
                  ? 'bg-primary text-dark shadow-[0_0_20px_rgba(var(--primary-rgb),0.5)] scale-105' 
                  : 'text-slate-500 hover:text-white hover:bg-white/5'
                }`}
                style={llaveIndex === idx ? { backgroundColor: 'var(--primary)' } : {}}
              >
                {llave.nombre}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 2. LA ARENA CENTRAL */}
      <div className="relative flex flex-col lg:flex-row items-center justify-center w-full max-w-7xl gap-10 lg:gap-20 px-6 animate-in fade-in zoom-in duration-700">
        <div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blur-[150px] rounded-full opacity-10 pointer-events-none"
          style={{ backgroundColor: 'var(--primary)' }}
        ></div>

        <div className="flex flex-col gap-6 w-full lg:w-auto order-2 lg:order-1 relative z-10">
          {slotsLeft.map((slotId, sIdx) => renderSlot(slotId, sIdx, 'left'))}
        </div>

        <div className="relative flex flex-col items-center order-1 lg:order-2 z-20">
          <div className="relative group mb-10">
            <Trophy 
              size={180} 
              style={{ color: 'var(--primary)' }}
              className="drop-shadow-[0_0_40px_rgba(var(--primary-rgb),0.6)]" 
            />
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-950 border-2 border-primary/20 px-8 py-2 rounded-xl backdrop-blur-xl shadow-2xl">
              <p className="text-[11px] font-black uppercase tracking-[0.5em] text-white">Championship 2026</p>
            </div>
          </div>

          <div className="bg-slate-950/80 border border-white/10 rounded-3xl p-6 w-full max-w-sm backdrop-blur-sm shadow-xl space-y-4">
            <div className="flex items-center gap-4 text-left">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest leading-none">Ubicación</p>
                <p className="text-base font-bold text-white uppercase italic leading-tight mt-1">{llaveActual.ubicacion_especifica || 'Por Confirmar'}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-left pt-3 border-t border-white/5">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest leading-none">Hora de Llamado</p>
                <p className="text-base font-bold text-white uppercase italic leading-tight mt-1">{llaveActual.hora_inicio || 'TBD'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 w-full lg:w-auto order-3 relative z-10">
          {slotsRight.map((slotId, sIdx) => renderSlot(slotId, sIdx, 'right'))}
        </div>
      </div>

      {/* MODAL DETALLE */}
      {selectedEquipo && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-sm" onClick={() => setSelectedEquipo(null)}></div>
          <div className="relative bg-slate-900 border-2 border-white/10 w-full max-w-lg rounded-[3rem] p-10 shadow-2xl overflow-hidden animate-in zoom-in duration-300">
             <button onClick={() => setSelectedEquipo(null)} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors cursor-pointer"><X size={24} /></button>
             <h2 className="text-5xl font-black text-white uppercase italic tracking-tighter leading-none mt-6">{selectedEquipo.nombre}</h2>
             <div className="mt-8 space-y-4 text-left">
                <div className="bg-white/5 p-5 rounded-2xl">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Prototipo</p>
                    <p className="text-white font-black italic text-lg">{selectedEquipo.robot}</p>
                </div>
                <div className="bg-white/5 p-5 rounded-2xl">
                    <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Integrantes</p>
                    <p className="text-white text-sm font-bold">{selectedEquipo.integrantes?.join(', ') || 'N/A'}</p>
                </div>
             </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default TournamentArena;