import conexion from '../db/sequelize.js'; 
import { DataTypes } from "sequelize";

const Vehiculo = conexion.define('Vehiculo', {
    id: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    marca: { 
        type: DataTypes.STRING, 
        allowNull: false 
    },
    modelo: { 
        type: DataTypes.STRING, 
        allowNull: false 
    },
    precio: { 
        type: DataTypes.FLOAT, 
        allowNull: false 
    },
    fechaSalida: { 
        type: DataTypes.DATE, 
        allowNull: true 
    },
    imagen: { 
        type: DataTypes.STRING, 
        allowNull: true 
    },
    activo: { 
        type: DataTypes.BOOLEAN, 
        defaultValue: true,
        allowNull: false 
    },
    tipo: { 
        type: DataTypes.STRING, 
        allowNull: false 
    }
}, {
    tableName: 'Vehiculos',
    timestamps: false
});

export default Vehiculo;