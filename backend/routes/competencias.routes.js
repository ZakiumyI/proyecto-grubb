const express = require('express');
const router = express.Router();
const Competencia = require('../models/competencia.model');

/**
 * @route   GET /api/competencias
 * @desc    Obtener la lista de todas las competencias para el Hero/Tabs
 */
router.get('/', async (req, res) => {
    try {
        const competencias = await Competencia.getAll();
        res.json(competencias);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener las competencias" });
    }
});

/**
 * @route   GET /api/competencias/:slug
 * @desc    Obtener detalles de una competencia específica (ej: futbolito)
 */
router.get('/:slug', async (req, res) => {
    try {
        const competencia = await Competencia.getById(req.params.slug);
        if (!competencia) {
            return res.status(404).json({ message: "Competencia no encontrada" });
        }
        res.json(competencia);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener los detalles" });
    }
});

/**
 * @route   POST /api/competencias/inscripcion
 * @desc    Registrar un nuevo equipo (Validación de RUT y duplicados incluida en el modelo)
 * @access  Protegido por Rate Limit en server.js
 */
router.post('/inscripcion', async (req, res) => {
    try {
        const { competenciaId, nombreEquipo, lider, integrantes } = req.body;

        // Validación de presencia de datos antes de procesar
        if (!competenciaId || !nombreEquipo || !lider || !lider.rut) {
            return res.status(400).json({ 
                message: "Faltan datos obligatorios para la inscripción." 
            });
        }

        const nuevoGrupo = await Competencia.createGroup({
            competenciaId,
            nombreEquipo,
            lider,
            integrantes: integrantes || []
        });

        res.status(201).json({
            message: "¡Inscripción exitosa!",
            data: nuevoGrupo
        });

    } catch (error) {
        // Captura errores de validación de RUT o nombres duplicados del modelo
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;