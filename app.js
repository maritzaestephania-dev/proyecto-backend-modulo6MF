const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');
const sequelize = require('./config/database');
const router = require('./routes/router');
const fileUpload = require('express-fileupload');

// Middlewares obligatorios para capturar JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// REQUERIMIENTO MÓDULO 6: Persistencia básica en archivos planos (Generador de Logs)
app.use((req, res, next) => {
    const logEntry = `[${new Date().toISOString()}] Método: ${req.method} | Ruta: ${req.url}\n`;
    fs.appendFileSync(path.join(__dirname, 'logs.txt'), logEntry);
    next();
});

// REQUERIMIENTO MÓDULO 8: Middleware para habilitar subida de archivos
app.use(fileUpload({
    limits: { fileSize: 2 * 1024 * 1024 }, // Límite de tamaño: 2MB
    abortOnLimit: true
}));

// Servir la carpeta de subidas de forma estática/pública
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Crear carpetas necesarias automáticamente si no existen al arrancar
if (!fs.existsSync(path.join(__dirname, 'uploads'))) {
    fs.mkdirSync(path.join(__dirname, 'uploads'));
}

// Conectar las rutas unificadas
app.use(router);

const PORT = 3000;

// Sincronizar modelos actualizando columnas automáticamente sin borrar datos
sequelize.sync({ alter: true })
    .then(() => {
        console.log('--- Conexión exitosa a PostgreSQL con Sequelize ---');
        console.log('--- Columnas actualizadas correctamente en las tablas ---');
        app.listen(PORT, () => {
            console.log(`🚀 Servidor final corriendo con éxito en http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error('❌ Error fatal en la base de datos:', err);
    });