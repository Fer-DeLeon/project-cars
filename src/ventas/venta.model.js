import { DataTypes } from 'sequelize';
import conexion from '../db/sequelize.js';

const VentaModel = conexion.define('Venta', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    fecha: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    total: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    nombreCliente: {
        type: DataTypes.STRING,
        allowNull: false, 
        defaultValue: 'Consumidor Final'
    }
}, {
    timestamps: false
});

export default VentaModel;