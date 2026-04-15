import { useState } from "react";
import { FaFacebookF, FaInstagram, FaEnvelope, FaMapMarkerAlt, FaHeadset } from "react-icons/fa";

function ContactoSection({ activa }) {
  const [formData, setFormData] = useState({
    email: "",
    motivo: "",
    mensaje: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Transmisión enviada:", formData);
    alert("Sistemas sincronizados. Mensaje enviado correctamente 👍");
    setFormData({ email: "", motivo: "", mensaje: "" });
  };

  return (
    <section id="contacto" className="py-24 bg-slate-950 text-white relative overflow-hidden border-t border-white/5">
      {/* Decoración de fondo dinámica basada en la competencia */}
      <div 
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[120px] -mr-48 -mt-48 opacity-20 transition-colors duration-1000"
        style={{ backgroundColor: 'var(--primary)' }}
      ></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[100px] -ml-36 -mb-36"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* COLUMNA IZQUIERDA: INFO TÁCTICA */}
          <div className="space-y-8">
            <div>
              <h2 className="font-black uppercase tracking-[0.4em] text-[10px] mb-4 italic opacity-50" style={{ color: 'var(--primary)' }}>
                Comms Channel_
              </h2>
              <h3 className="text-5xl font-black mb-6 leading-[0.9] uppercase italic tracking-tighter">
                ¿Dudas sobre la <br />
                <span className="underline decoration-white/10 underline-offset-8" style={{ color: 'var(--primary)' }}>competencia?</span>
              </h3>
              <p className="text-slate-400 text-sm font-medium max-w-md uppercase tracking-wider leading-relaxed">
                Estamos en línea para resolver fallos técnicos, coordinar auspicios o gestionar tu ingreso al equipo de desarrollo.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 group-hover:border-primary/50 group-hover:text-primary transition-all duration-500" style={{ '--tw-group-hover-text': 'var(--primary)' }}>
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Enlace de Datos</p>
                  <p className="text-lg font-bold font-mono tracking-tight">contacto@grubb.cl</p>
                </div>
              </div>

              <div className="flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 group-hover:border-primary/50 group-hover:text-primary transition-all duration-500">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Base de Operaciones</p>
                  <p className="text-lg font-bold font-mono tracking-tight text-balance">Lab. de Robótica, Universidad del Bío-Bío</p>
                </div>
              </div>
            </div>

            {/* Redes Sociales Estilo Grubb */}
            <div className="flex gap-4 pt-4">
              {[
                { icon: <FaFacebookF />, url: "#" },
                { icon: <FaInstagram />, url: "#" }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  className="w-12 h-12 border border-white/5 rounded-xl flex items-center justify-center text-slate-500 hover:text-white transition-all duration-300 bg-white/5 hover:bg-primary/20"
                  style={{ '--hover-bg': 'var(--primary)' }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* COLUMNA DERECHA: TERMINAL DE CONTACTO */}
          <div className="relative">
            <div className="bg-slate-900/40 backdrop-blur-3xl p-10 rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden">
              {/* Decoración de esquina tipo terminal */}
              <div className="absolute top-0 right-0 p-4 opacity-20">
                <FaHeadset size={40} />
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">ID de Usuario (Email)</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="user@network.com"
                    className="w-full bg-black/40 border border-white/5 rounded-2xl px-5 py-4 text-white placeholder:text-slate-700 focus:outline-none focus:border-primary transition-all font-mono text-sm"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Protocolo de Asunto</label>
                  <div className="relative">
                    <select
                      name="motivo"
                      className="w-full bg-black/40 border border-white/5 rounded-2xl px-5 py-4 text-white appearance-none focus:outline-none focus:border-primary transition-all cursor-pointer font-mono text-sm uppercase tracking-tighter"
                      value={formData.motivo}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled className="bg-slate-900">-- Seleccionar Motivo --</option>
                      <option value="duda" className="bg-slate-900">Consulta de Reglamento</option>
                      <option value="sugerencia" className="bg-slate-900">Sugerencia Técnica</option>
                      <option value="unirme" className="bg-slate-900">Reclutamiento (Join Team)</option>
                      <option value="auspicio" className="bg-slate-900">Alianza / Auspicio</option>
                      <option value="otro" className="bg-slate-900">Otros Mensajes</option>
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-600 text-[10px]">▼</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Mensaje Encriptado</label>
                  <textarea
                    name="mensaje"
                    rows="3"
                    placeholder="Escribe tu mensaje aquí..."
                    className="w-full bg-black/40 border border-white/5 rounded-2xl px-5 py-4 text-white placeholder:text-slate-700 focus:outline-none focus:border-primary transition-all font-mono text-sm resize-none"
                    value={formData.mensaje}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    className="w-full py-5 rounded-2xl bg-white text-black font-black uppercase italic tracking-tighter hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
                    style={{ backgroundColor: 'var(--primary)' }}
                  >
                    <span className="group-hover:translate-x-1 transition-transform">Transmitir Datos</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default ContactoSection;