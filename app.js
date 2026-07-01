/**
 * ARCHIVO PRINCIPAL DE LA APLICACIÓN (app.js)
 * Inicializa el servidor Express y conecta los middlewares globales y rutas.
 */

const express = require('express');
const path = require('path');
const dotenv = require('dotenv');

// Importación correcta de módulos locales
const loggerMiddleware = require('./middlewares/logger.middleware.js');
const mainRouter = require('./routes/router.js');

// Configuración de variables de entorno
dotenv.config({ path: path.join(__dirname, 'config', '.env') });

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares para procesar datos
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Registro de accesos en archivo plano
app.use(loggerMiddleware);

// Servir archivos estáticos de la carpeta public
app.use(express.static(path.join(__dirname, 'public')));

// Enrutador principal
app.use('/', mainRouter);

// Inicialización formal del servidor
app.listen(PORT, () => {
    console.log(`==============================================`);
    console.log(`🚀 Servidor iniciado exitosamente.`);
    console.log(`🌍 Escuchando en el puerto: ${PORT}`);
    console.log(`💻 Modo de desarrollo activo.`);
    console.log(`==============================================`);
});