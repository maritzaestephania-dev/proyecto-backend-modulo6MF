const sequelize = require('../config/database');
const { Usuario, Producto } = require('../models/Producto');
const jwt = require('jsonwebtoken');
const path = require('path');

exports.crearUsuarioTransaccion = async (req, res) => {
    const t = await sequelize.transaction(); 
    try {
        const { nombre, correo_electronico, contrasena, producto, saldo } = req.body;
        const nuevoUsuario = await Usuario.create({ nombre, correo_electronico, contrasena }, { transaction: t });
        await Producto.create({ producto, saldo, usuarioId: nuevoUsuario.id }, { transaction: t });
        await t.commit();
        res.status(201).json({ status: "success", message: "Usuario y producto creados.", data: nuevoUsuario });
    } catch (error) {
        await t.rollback();
        res.status(500).json({ status: "error", error: error.message });
    }
};

exports.obtenerUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.findAll({
            attributes: ['id', 'nombre', 'correo_electronico', 'imagen_url'], 
            include: [{ model: Producto, as: 'pedidos' }] 
        });
        res.status(200).json({ status: "success", data: usuarios });
    } catch (error) {
        res.status(500).json({ status: "error", error: error.message });
    }
};

exports.loginUsuario = async (req, res) => {
    try {
        const { correo_electronico, contrasena } = req.body;
        const usuarioFound = await Usuario.findOne({ where: { correo_electronico } });

        if (!usuarioFound || usuarioFound.contrasena !== contrasena) {
            return res.status(401).json({ status: "error", message: "Credenciales incorrectas." });
        }

        const token = jwt.sign(
            { id: usuarioFound.id, correo: usuarioFound.correo_electronico },
            'FIRMA_SECRETA_SUPER_COMPLEJA_M8',
            { expiresIn: '1h' }
        );

        res.status(200).json({ status: "success", message: "Logueado con éxito.", token });
    } catch (error) {
        res.status(500).json({ status: "error", error: error.message });
    }
};

exports.subirFotoPerfil = async (req, res) => {
    try {
        if (!req.files || Object.keys(req.files).length === 0) {
            return res.status(400).json({ status: "error", message: "No hay archivo." });
        }

        const foto = req.files.avatar;
        const extensionesPermitidas = ['.png', '.jpg', '.jpeg'];
        const ext = path.extname(foto.name).toLowerCase();

        if (!extensionesPermitidas.includes(ext)) {
            return res.status(415).json({ status: "error", message: "Extensión no válida." });
        }

        const nombreUnico = `${Date.now()}_${foto.name}`;
        const rutaDestino = path.join(__dirname, '../uploads', nombreUnico);

        foto.mv(rutaDestino, async (err) => {
            if (err) return res.status(500).json({ status: "error", message: "Error al mover archivo." });

            await Usuario.update(
                { imagen_url: `/uploads/${nombreUnico}` },
                { where: { id: req.user.id } }
            );

            res.status(200).json({ status: "success", message: "Foto subida.", url: `/uploads/${nombreUnico}` });
        });
    } catch (error) {
        res.status(500).json({ status: "error", error: error.message });
    }
};