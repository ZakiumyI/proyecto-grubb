import React from 'react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";

const Footer = ({ activa }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900 mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* COLUMNA 1: BRAND & LOGO */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-950 font-black"
                style={{ backgroundColor: 'var(--primary)' }}
              >
                G
              </div>
              <span className="text-2xl font-black text-white tracking-tighter uppercase italic">
                GRUBB<span style={{ color: 'var(--primary)' }}>.</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs font-medium">
              Grupo de Robótica de la Universidad del Bío-Bío. 
              Impulsando la innovación tecnológica y el desarrollo de sistemas autónomos desde el sur de Chile.
            </p>
          </div>

          {/* COLUMNA 2: NAVEGACIÓN RÁPIDA (Adaptada al Torneo) */}
          <div>
            <h4 className="text-white font-black uppercase tracking-[0.3em] text-[10px] mb-8 opacity-50">Navegación</h4>
            <ul className="space-y-4 text-sm">
              {['Inicio', 'Cronograma', 'Arena', 'Inscripción', 'FAQ'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    className="hover:text-white transition-all duration-300 flex items-center gap-2 group uppercase font-bold text-xs tracking-widest"
                  >
                    <span 
                      className="h-[1px] w-0 group-hover:w-3 transition-all"
                      style={{ backgroundColor: 'var(--primary)' }}
                    ></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMNA 3: SOCIAL */}
          <div>
            <h4 className="text-white font-black uppercase tracking-[0.3em] text-[10px] mb-8 opacity-50">Conéctate</h4>
            <div className="flex gap-4 mb-6">
              {[
                { icon: <FaFacebookF />, url: "#" },
                { icon: <FaInstagram />, url: "#" },
                { icon: <FaLinkedinIn />, url: "#" },
                { icon: <FaGithub />, url: "#" }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:border-transparent hover:text-slate-950 transition-all duration-300"
                  style={{ 
                    '--hover-bg': 'var(--primary)',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <p className="text-xs italic text-slate-600 font-medium">
              Sigue nuestros avances en tiempo real a través de nuestras redes.
            </p>
          </div>
        </div>

        {/* LÍNEA FINAL DE CRÉDITOS */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-mono tracking-tight uppercase font-bold text-slate-600">
            &copy; {currentYear} GRUBB UBB. TODOS LOS DERECHOS RESERVADOS.
          </p>
          <div className="flex gap-6 text-[9px] uppercase font-black tracking-[0.2em]">
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <span className="text-slate-800">|</span>
            <span className="text-slate-600 italic">Desarrollado por el equipo de software GRUBB</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;