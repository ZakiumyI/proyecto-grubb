import React, { useState, useEffect } from 'react';
import { User, Users, Bot, School, Send, CheckCircle, Plus, Trash2, Phone, Mail, Fingerprint } from 'lucide-react';

const Registration = ({ activa }) => {
  const [enviado, setEnviado] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Estado para los integrantes (empezamos con el capitán + 1)
  const [integrantes, setIntegrantes] = useState([
    { nombre: '', apellido: '', rut: '', esCapitan: true, email: '', telefono: '' }
  ]);

  const maxIntegrantes = activa?.capacidad_max_equipo || 4;

  const agregarIntegrante = () => {
    if (integrantes.length < maxIntegrantes) {
      setIntegrantes([...integrantes, { nombre: '', apellido: '', rut: '', esCapitan: false }]);
    }
  };

  const eliminarIntegrante = (index) => {
    if (index === 0) return; // No se puede eliminar al capitán
    const nuevos = integrantes.filter((_, i) => i !== index);
    setIntegrantes(nuevos);
  };

  const handleChange = (index, field, value) => {
    const nuevos = [...integrantes];
    nuevos[index][field] = value;
    setIntegrantes(nuevos);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Aquí iría la lógica de validación de RUT contra tu base de datos
    setTimeout(() => {
      setLoading(false);
      setEnviado(true);
    }, 2000);
  };

  if (enviado) {
    return (
      <section className="py-24 flex flex-col items-center text-center px-6 animate-in fade-in zoom-in">
        <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(var(--primary-rgb),0.3)]">
          <CheckCircle size={48} className="text-primary" />
        </div>
        <h2 className="text-4xl font-black text-white uppercase italic tracking-tighter">Registro de Escuadra Completo</h2>
        <p className="text-slate-400 mt-4 max-w-md uppercase text-[10px] font-bold tracking-[0.2em] leading-relaxed">
          Los datos han sido encriptados y enviados al servidor. Se verificará la duplicidad de RUTs en {activa?.titulo} antes de confirmar el cupo.
        </p>
        <button onClick={() => setEnviado(false)} className="mt-10 text-primary font-black uppercase italic text-xs border-b border-primary pb-1">Volver al Panel</button>
      </section>
    );
  }

  return (
    <section id="inscripcion" className="py-24 relative px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-white uppercase italic tracking-tighter leading-none">Formulario de <span className="text-primary">Admisión</span></h2>
          <p className="text-slate-500 text-[10px] font-black uppercase mt-4 tracking-[0.4em]">Categoría: {activa?.titulo}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* 1. DATOS DEL EQUIPO Y ROBOT */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white/5 p-8 rounded-[2.5rem] border border-white/10 shadow-2xl">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-500 flex items-center gap-2 ml-2"><Users size={12}/> Nombre del Equipo</label>
              <input required type="text" className="w-full bg-slate-950 border border-white/10 rounded-xl px-5 py-3 text-white focus:border-primary outline-none transition-all font-bold italic" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-500 flex items-center gap-2 ml-2"><Bot size={12}/> Nombre del Robot</label>
              <input required type="text" className="w-full bg-slate-950 border border-white/10 rounded-xl px-5 py-3 text-white focus:border-primary outline-none transition-all font-bold italic" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-500 flex items-center gap-2 ml-2"><School size={12}/> Universidad / Institución</label>
              <input required type="text" className="w-full bg-slate-950 border border-white/10 rounded-xl px-5 py-3 text-white focus:border-primary outline-none transition-all font-bold italic" />
            </div>
          </div>

          {/* 2. GESTIÓN DE INTEGRANTES */}
          <div className="space-y-6">
            <div className="flex justify-between items-end px-4">
              <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">Configuración de Tripulación</h3>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Capacidad: {integrantes.length} / {maxIntegrantes}</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {integrantes.map((integ, index) => (
                <div key={index} className={`relative grid grid-cols-1 md:grid-cols-12 gap-4 p-6 rounded-3xl border transition-all ${integ.esCapitan ? 'bg-primary/5 border-primary/30' : 'bg-white/5 border-white/10'}`}>
                  
                  {/* Etiqueta Flotante */}
                  <div className="md:col-span-12 flex justify-between items-center mb-2">
                    <span className={`text-[9px] font-black uppercase px-3 py-1 rounded-full ${integ.esCapitan ? 'bg-primary text-dark' : 'bg-white/10 text-white'}`}>
                      {integ.esCapitan ? 'Capitán & Contacto' : `Integrante ${index + 1}`}
                    </span>
                    {!integ.esCapitan && (
                      <button type="button" onClick={() => eliminarIntegrante(index)} className="text-red-500/50 hover:text-red-500 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>

                  {/* Campos Comunes */}
                  <div className="md:col-span-3">
                    <input 
                      required 
                      placeholder="Nombre" 
                      value={integ.nombre}
                      onChange={(e) => handleChange(index, 'nombre', e.target.value)}
                      className="w-full bg-slate-950/50 border border-white/5 rounded-xl px-4 py-3 text-white text-sm focus:border-primary outline-none" 
                    />
                  </div>
                  <div className="md:col-span-3">
                    <input 
                      required 
                      placeholder="Apellido" 
                      value={integ.apellido}
                      onChange={(e) => handleChange(index, 'apellido', e.target.value)}
                      className="w-full bg-slate-950/50 border border-white/5 rounded-xl px-4 py-3 text-white text-sm focus:border-primary outline-none" 
                    />
                  </div>
                  <div className="md:col-span-3">
                    <div className="relative">
                      <Fingerprint className="absolute right-3 top-3 text-slate-700" size={16}/>
                      <input 
                        required 
                        placeholder="RUT (12.345.678-9)" 
                        value={integ.rut}
                        onChange={(e) => handleChange(index, 'rut', e.target.value)}
                        className="w-full bg-slate-950/50 border border-white/5 rounded-xl px-4 py-3 text-white text-sm focus:border-primary outline-none font-mono" 
                      />
                    </div>
                  </div>

                  {/* Campos Extra solo Capitán */}
                  {integ.esCapitan && (
                    <>
                      <div className="md:col-span-6 flex gap-4 mt-2">
                        <div className="flex-1 relative">
                          <Mail className="absolute left-3 top-3 text-primary/40" size={16}/>
                          <input required type="email" placeholder="Email de contacto" className="w-full bg-slate-950/50 border border-white/5 rounded-xl pl-10 pr-4 py-3 text-white text-sm focus:border-primary outline-none" />
                        </div>
                        <div className="flex-1 relative">
                          <Phone className="absolute left-3 top-3 text-primary/40" size={16}/>
                          <input required type="tel" placeholder="Teléfono" className="w-full bg-slate-950/50 border border-white/5 rounded-xl pl-10 pr-4 py-3 text-white text-sm focus:border-primary outline-none" />
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}

              {integrantes.length < maxIntegrantes && (
                <button 
                  type="button" 
                  onClick={agregarIntegrante}
                  className="group flex items-center justify-center gap-3 p-6 border-2 border-dashed border-white/5 rounded-3xl text-slate-500 hover:text-primary hover:border-primary/50 transition-all cursor-pointer"
                >
                  <Plus size={20} className="group-hover:rotate-90 transition-transform" />
                  <span className="text-xs font-black uppercase tracking-widest">Añadir Integrante</span>
                </button>
              )}
            </div>
          </div>

          {/* 3. BOTÓN FINAL */}
          <div className="pt-10">
            <button 
              disabled={loading}
              className="w-full bg-primary p-6 rounded-[2rem] text-dark font-black uppercase italic text-2xl tracking-tighter shadow-[0_15px_40px_rgba(var(--primary-rgb),0.3)] hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Sincronizando con el servidor...' : 'Confirmar Inscripción de Escuadra'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Registration;