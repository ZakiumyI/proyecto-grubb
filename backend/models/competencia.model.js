const fs = require('fs/promises');
const path = require('path');
const { validarRut } = require('../utils/validaciones');

const dbPath = path.join(__dirname, '../data/competencias.json');
const inscripcionesPath = path.join(__dirname, '../data/inscripciones.json');

const Competencia = {
    getAll: async () => {
        const data = await fs.readFile(dbPath, 'utf-8');
        return JSON.parse(data);
    },

    getById: async (slug) => {
        const data = await fs.readFile(dbPath, 'utf-8');
        const competencias = JSON.parse(data);
        return competencias.find(c => c.slug === slug);
    },

    createGroup: async (datos) => {
        const data = await fs.readFile(inscripcionesPath, 'utf-8');
        const inscripciones = JSON.parse(data);

        // 1. Validar RUTs
        const rutsAValidar = [datos.lider.rut, ...datos.integrantes.map(i => i.rut)];
        rutsAValidar.forEach(rut => {
            if (!validarRut(rut)) throw new Error(`El RUT ${rut} no es válido.`);
        });

        // 2. Nombre de equipo único en la competencia
        const nombreOcupado = inscripciones.some(ins => 
            ins.competenciaId === datos.competenciaId && 
            ins.nombreEquipo.toLowerCase() === datos.nombreEquipo.toLowerCase()
        );
        if (nombreOcupado) throw new Error("Este nombre de equipo ya está registrado en esta categoría.");

        // 3. Un RUT no puede estar dos veces en la misma competencia
        inscripciones.forEach(ins => {
            if (ins.competenciaId === datos.competenciaId) {
                const rutsExistentes = [ins.lider.rut, ...ins.integrantes.map(i => i.rut)];
                const duplicado = rutsAValidar.find(rut => rutsExistentes.includes(rut));
                if (duplicado) throw new Error(`El RUT ${duplicado} ya está inscrito en esta competencia.`);
            }
        });

        const nuevoGrupo = {
            id: Date.now(),
            ...datos,
            fechaInscripcion: new Date().toISOString()
        };

        inscripciones.push(nuevoGrupo);
        await fs.writeFile(inscripcionesPath, JSON.stringify(inscripciones, null, 2));
        return nuevoGrupo;
    }
};

module.exports = Competencia;