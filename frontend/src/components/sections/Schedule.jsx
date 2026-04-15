import React from 'react';
import { Clock, CheckCircle2, PlayCircle, Circle } from 'lucide-react';

const Schedule = ({ activa }) => {
  if (!activa || !activa.cronograma) return null;

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Encabezado de Sección */}
        <div className="mb-16">
          <h2 className="text-4xl font-black uppercase italic tracking-tighter flex items-center gap-4">
            <span className="w-12 h-[2px]" style={{ backgroundColor: 'var(--primary)' }}></span>
            Cronograma del Evento
          </h2>
          <p className="text-slate-500 mt-2 ml-16 font-medium">
            Sigue el orden de las actividades en tiempo real.
          </p>
        </div>

        {/* Contenedor de la Línea de Tiempo */}
        <div className="relative ml-4 md:ml-12">
          
          {/* La Línea Vertical de fondo */}
          <div className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-slate-800"></div>

          <div className="space-y-12">
            {activa.cronograma.map((item, index) => {
              const isPast = item.estado === 'pasado';
              const isLive = item.estado === 'en vivo';

              return (
                <div key={index} className="relative pl-12 group">
                  
                  {/* El Punto en la línea */}
                  <div 
                    className={`absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-dark z-10 transition-all duration-500 ${
                      isLive ? 'scale-125 shadow-[0_0_15px_var(--primary)]' : 'scale-100'
                    }`}
                    style={{ 
                      backgroundColor: isPast || isLive ? 'var(--primary)' : '#1e293b',
                      borderColor: '#020617' 
                    }}
                  >
                    {isLive && (
                      <span className="absolute inset-0 rounded-full animate-ping opacity-75" style={{ backgroundColor: 'var(--primary)' }}></span>
                    )}
                  </div>

                  {/* Contenido de la Actividad */}
                  <div className={`transition-all duration-500 ${isLive ? 'opacity-100 translate-x-2' : 'opacity-60 group-hover:opacity-100'}`}>
                    <div className="flex items-center gap-3 mb-1">
                      <Clock size={14} style={{ color: isLive ? 'var(--primary)' : '#64748b' }} />
                      <span className={`font-mono font-bold ${isLive ? 'text-white' : 'text-slate-500'}`}>
                        {item.hora}
                      </span>
                      {isLive && (
                        <span 
                          className="text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-tighter animate-pulse"
                          style={{ backgroundColor: 'var(--primary)', color: '#000' }}
                        >
                          En Vivo
                        </span>
                      )}
                    </div>
                    
                    <h3 className={`text-xl font-bold uppercase ${isLive ? 'text-white' : 'text-slate-300'}`}>
                      {item.actividad}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Schedule;