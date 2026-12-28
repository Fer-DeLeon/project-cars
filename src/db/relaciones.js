import conexion from './sequelize.js';
import UserModel from '../usuarios/usuario.model.js';
import VentaModel from '../ventas/venta.model.js';
import VentaVehiculoModel from '../ventas/venta-vehiculos.model.js';
import Vehiculo from '../vehiculos/vehiculo.model.js';

// Relación Venta <-> VentaVehiculo
VentaModel.hasMany(VentaVehiculoModel, { foreignKey: 'ventaId' });
VentaVehiculoModel.belongsTo(VentaModel, { foreignKey: 'ventaId' });

// Relación Usuario <-> Venta
UserModel.hasMany(VentaModel, { foreignKey: 'usuarioId' });
VentaModel.belongsTo(UserModel, { foreignKey: 'usuarioId' });

// Relación VentaVehiculo <-> Vehiculo
VentaVehiculoModel.belongsTo(Vehiculo, { foreignKey: 'vehiculoId' });
Vehiculo.hasMany(VentaVehiculoModel, { foreignKey: 'vehiculoId' }); 

export const iniciarDB = async () => {
    await conexion.authenticate();
    console.log("Conexion a la base de datos establecida.");

    await conexion.sync();
    console.log("Modelos sincronizados.");
};