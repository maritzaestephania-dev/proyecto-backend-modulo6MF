const fs = require('fs');
const path = require('path');

const loggerMiddleware = (req, res, next) => {
    const ahora = new Date();
    const logLinea = `[${ahora.toLocaleDateString()} - ${ahora.toLocaleTimeString()}] ${req.method} | ${req.originalUrl}\n`;
    const rutaLog = path.join(__dirname, '..', 'logs', 'log.txt');

    fs.appendFile(rutaLog, logLinea, (err) => {
        if (err) console.error('Error en log físico:', err);
    });
    next();
};

module.exports = loggerMiddleware;