import ExcelJS from 'exceljs';
import VentaModel from './venta.model.js';
import VentaVehiculoModel from './venta-vehiculos.model.js';
import Vehiculo from '../vehiculos/vehiculo.model.js';
import UserModel from '../usuarios/usuario.model.js';

export const traerTodasLasVentas = async () => {
    const ventas = await VentaModel.findAll({
        include: [
            {
                model: UserModel,
                attributes: ['nombre', 'email']
            },
            {
                model: VentaVehiculoModel,
                include: [
                    { model: Vehiculo }
                ]
            }
        ]
    });
    
    return ventas;
};

export const registrarVenta = async (datosVenta) => {
    const nuevaVenta = await VentaModel.create({
        total: datosVenta.total,
        nombreCliente: datosVenta.nombreCliente, 
        usuarioId: 1 
    });

    if (datosVenta.vehiculos && datosVenta.vehiculos.length > 0) {
        const registrosPromesas = datosVenta.vehiculos.map(vehiculo => {
            return VentaVehiculoModel.create({
                ventaId: nuevaVenta.id,
                vehiculoId: vehiculo.id,
                tipoVehiculo: vehiculo.tipo, 
                cantidad: vehiculo.cantidad,
                precioUnitario: vehiculo.precio
            });
        });

        await Promise.all(registrosPromesas);
    }

    return nuevaVenta;
};

export const generarExcelVentas = async () => {
    const ventas = await traerTodasLasVentas();

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Reporte de Ventas');

    worksheet.columns = [
        { header: 'ID Venta', key: 'id', width: 10 },
        { header: 'Fecha', key: 'fecha', width: 20 },
        { header: 'Total ($)', key: 'total', width: 15 },
        { header: 'Cliente', key: 'cliente', width: 25 },
        { header: 'Cant. Artículos', key: 'articulos', width: 15 }
    ];

    ventas.forEach(venta => {
        worksheet.addRow({
            id: venta.id,
            fecha: venta.fecha ? venta.fecha.toLocaleDateString() : 'N/A',
            total: venta.total,
            cliente: venta.nombreCliente, 
            articulos: venta.VentaVehiculos ? venta.VentaVehiculos.length : 0
        });
    });

    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFCCCCCC' }
    };

    return await workbook.xlsx.writeBuffer();
};