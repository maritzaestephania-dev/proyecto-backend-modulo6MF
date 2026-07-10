const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Usuario = require('./Usuario');

const Producto = sequelize.define('Producto', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    producto: {
        type: DataTypes.STRING,
        allowNull: false
    },
    saldo: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}, {
    timestamps: false
});

// Relación de la Lección 6: Un Usuario tiene muchos Productos (Pedidos)
Usuario.hasMany(Producto, { foreignKey: 'usuarioId', as: 'pedidos' });
Producto.belongsTo(Usuario, { foreignKey: 'usuarioId' });

module.exports = { Usuario, Producto };