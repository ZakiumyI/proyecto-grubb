import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Zap, ShieldCheck, Cpu, Info } from 'lucide-react';

const FAQ = ({ activa }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const preguntasGlobales = [
    {
      icon: <Zap size={18} />,
      q: "¿Hay puntos de energía en los Pits?",
      a: "Sí, cada equipo tendrá acceso a una conexión de 220V. Se recomienda traer su propia zapatilla/alargador certificado."
    },
    {
      icon: <ShieldCheck size={18} />,
      q: "¿Qué sucede si mi robot pierde conexión?",
      a: "Si el robot queda fuera de control por más de 10 segundos, el juez detendrá el combate o la carrera."
    }
  ];

  const preguntasEspecificas = (activa?.preguntas_frecuentes || []).map(p => ({
    ...p,
    icon: <Cpu size={18} />
  }));

  const todasLasPreguntas = [...preguntasEspecificas, ...preguntasGlobales];

  return (
    <section id="faq" className="py-24 px-6 relative">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/10">
            <HelpCircle size={24} className="text-slate-400" />
          </div>
          <h2 className="text-4xl font-black text-white uppercase italic tracking-tighter">
            Consultas <span style={{ color: 'var(--primary)' }}>Técnicas</span>
          </h2>
        </div>

        <div className="space-y-4">
          {todasLasPreguntas.map((item, i) => (
            <div 
              key={i} 
              // Lógica de Brillo en Hover y Activo
              className={`group border rounded-[2rem] transition-all duration-500 bg-slate-950/50 
                ${openIndex === i 
                  ? 'border-primary/50 shadow-[0_0_30px_rgba(var(--primary-rgb),0.2)]' 
                  : 'border-white/5 hover:border-primary/40 hover:shadow-[0_0_20px_rgba(var(--primary-rgb),0.15)]'
                }`}
              style={{
                // Usamos inline styles para inyectar el resplandor dinámico basado en el color primario
                '--glow-color': activa?.colores?.primario + '33', // 33 es 20% alpha en hex
              }}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-7 cursor-pointer"
              >
                <div className="flex items-center gap-5 text-left">
                  <span 
                    className="transition-colors duration-300 text-slate-600 group-hover:text-primary"
                    style={openIndex === i ? { color: 'var(--primary)' } : {}}
                  >
                    {item.icon}
                  </span>
                  <span className={`font-black uppercase italic text-sm tracking-tight transition-all 
                    ${openIndex === i ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
                    {item.q}
                  </span>
                </div>
                
                <div 
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 
                    ${openIndex === i ? 'bg-primary/20 rotate-180' : 'bg-white/5 group-hover:bg-primary/10'}`}
                >
                  <ChevronDown 
                    size={16} 
                    className={openIndex === i ? 'text-primary' : 'text-slate-600 group-hover:text-primary'}
                    style={openIndex === i ? { color: 'var(--primary)' } : {}}
                  />
                </div>
              </button>
              
              <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === i ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="px-20 pb-8 flex gap-4">
                  <div className="w-1 h-auto rounded-full opacity-20" style={{ backgroundColor: 'var(--primary)' }}></div>
                  <p className="text-slate-400 text-[11px] font-bold leading-relaxed uppercase tracking-widest py-1">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Banner de Reglamento con brillo sutil */}
        <div className="mt-12 p-6 rounded-3xl bg-white/5 border border-dashed border-white/10 flex items-center gap-4 hover:border-primary/30 transition-colors duration-500">
          <Info size={20} style={{ color: 'var(--primary)' }} />
          <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest">
            ¿Tu duda no está aquí? Descarga el <a href={activa?.multimedia?.pdf_reglas} className="text-white hover:underline underline-offset-4" style={{ textDecorationColor: 'var(--primary)' }}>Reglamento Completo</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQ;