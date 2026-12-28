import conexion from '../db/sequelize.js';
import { DataTypes } from 'sequelize';


const UserModel = conexion.define("User", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING,
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
    },
    password: {
        type: DataTypes.STRING,
    },
    rol: {
        type: DataTypes.ENUM('admin', 'tester'),
        defaultValue: 'admin',
        allowNull: false,
    }
});

export default UserModel;