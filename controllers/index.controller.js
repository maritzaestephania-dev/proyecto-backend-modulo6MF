const path = require('path');

exports.renderHome = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
};

exports.getStatus = (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Servidor operativo",
        data: { environment: "development", version: "1.0.0", uptime: process.uptime() }
    });
};