/**
 * Servicio para conectar el Frontend con el Backend
 */
const API_URL = '/api/competencias';

// Obtener todas las competencias (Futbolito, Sumo, etc.)
export const fetchCompetencias = async () => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Error al cargar competencias');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error en fetchCompetencias:", error);
        return []; // Retorna un array vacío para que el Front no explote
    }
};

// Obtener una competencia por su slug (ej: 'futbolito')
export const fetchCompetenciaBySlug = async (slug) => {
    try {
        const response = await fetch(`${API_URL}/${slug}`);
        if (!response.ok) throw new Error('Error al cargar la competencia');
        return await response.json();
    } catch (error) {
        console.error("Error en fetchCompetenciaBySlug:", error);
        return null;
    }
};

// Registrar un equipo nuevo
export const registrarInscripcion = async (datos) => {
    const response = await fetch(`${API_URL}/inscripcion`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });
    
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Error en la inscripción');
    return result;
};