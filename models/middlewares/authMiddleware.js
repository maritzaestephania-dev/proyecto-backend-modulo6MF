const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            status: "error",
            message: "Acceso denegado. No se proporcionó un token."
        });
    }

    try {
        const verificado = jwt.verify(token, 'FIRMA_SECRETA_SUPER_COMPLEJA_M8');
        req.user = verificado;
        next();
    } catch (error) {
        return res.status(403).json({
            status: "error",
            message: "Token inválido o expirado."
        });
    }
};