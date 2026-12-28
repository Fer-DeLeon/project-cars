import conexion from '../db/sequelize.js';
import { DataTypes } from 'sequelize';

const VentaVehiculoModel = conexion.define("VentaVehiculo", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    ventaId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'Venta', key: 'id' },
    },
    vehiculoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    tipoVehiculo: {
        type: DataTypes.ENUM('auto', 'moto'),
        allowNull: false,
    },
    cantidad: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
    },
    precioUnitario: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
});

export default VentaVehiculoModel;