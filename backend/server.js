const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const competenciasRoutes = require('./routes/competencias.routes');

const app = express();
const PORT = process.env.PORT || 4000;

// 1. Middlewares Globales
app.use(cors());
app.use(express.json());

// 2. Definición del Rate Limit
const inscripcionLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 5, 
    message: { message: "Demasiados intentos desde esta IP, intenta más tarde." }
});

// 3. Aplicar el limitador ANTES de las rutas que quieres proteger
// Esto intercepta la solicitud antes de que llegue al router
app.use('/api/competencias/inscripcion', inscripcionLimiter);

// 4. Uso de Rutas
app.use('/api/competencias', competenciasRoutes);

// 5. Manejo de rutas no encontradas (SIEMPRE AL FINAL)
app.use((req, res) => {
    res.status(404).json({ message: "Ruta no encontrada" });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor de Competencias listo en http://localhost:${PORT}`);
});