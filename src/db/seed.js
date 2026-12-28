import conexion from "./sequelize.js";
import Vehiculo from "../vehiculos/vehiculo.model.js"; 

const vehiculosIniciales = [
    { marca: "Volkswagen", modelo: "Virtus", precio: 32000000, activo: true, imagen: "Auto1.jpg", tipo: "auto" },
    { marca: "Ford", modelo: "Territory", precio: 58367200, activo: true, imagen: "Auto2.jpg", tipo: "auto" },
    { marca: "Volkswagen", modelo: "Golf GTI", precio: 42000000, activo: true, imagen: "Auto3.jpg", tipo: "auto" },
    { marca: "Chevrolet", modelo: "Onix", precio: 15000000, activo: true, imagen: "Auto4.jpg", tipo: "auto" },
    { marca: "Chevrolet", modelo: "Sonic", precio: 12000000, activo: true, imagen: "Auto5.jpeg", tipo: "auto" },
    { marca: "Toyota", modelo: "Yaris", precio: 20000000, activo: true, imagen: "Auto6.jpg", tipo: "auto" },
    { marca: "Peugeot", modelo: "208", precio: 11000000, activo: true, imagen: "Auto7.jpg", tipo: "auto" },
    { marca: "Peugeot", modelo: "206", precio: 9000000, activo: true, imagen: "Auto8.jpg", tipo: "auto" },
    { marca: "Toyota", modelo: "Yaris Hatchback", precio: 30000000, activo: true, imagen: "Auto9.jpg", tipo: "auto" },
    { marca: "Chevrolet", modelo: "Aveo", precio: 22000000, activo: true, imagen: "Auto10.png", tipo: "auto" },
    { marca: "Ford", modelo: "Ka", precio: 6000000, activo: true, imagen: "Auto11.jpg", tipo: "auto" },
    { marca: "Toyota", modelo: "Corolla GRR-Sport", precio: 37000000, activo: true, imagen: "Auto15.jpeg", tipo: "auto" },
    { marca: "Toyota", modelo: "Hilux", precio: 35000000, activo: true, imagen: "Auto16.jpeg", tipo: "auto" },
    { marca: "Suzuki", modelo: "GN 125", precio: 4000000, activo: true, imagen: "Moto1.png", tipo: "moto" },
    { marca: "Yamaha", modelo: "FZ-S", precio: 5500000, activo: true, imagen: "Moto2.jpg", tipo: "moto" },
    { marca: "Kawasaki", modelo: "Z900", precio: 30000000, activo: true, imagen: "Moto3.jpg", tipo: "moto" },
    { marca: "Suzuki", modelo: "Gixxer SF", precio: 5550000, activo: true, imagen: "Moto4.jpg", tipo: "moto" },
    { marca: "Yamaha", modelo: "MT-03", precio: 12435000, activo: true, imagen: "Moto5.png", tipo: "moto" },
    { marca: "Yamaha", modelo: "YZF-R1", precio: 60000000, activo: true, imagen: "Moto6.jpg", tipo: "moto" },
    { marca: "Suzuki", modelo: "Gixxer 250", precio: 9000000, activo: true, imagen: "Moto7.png", tipo: "moto" },
    { marca: "Suzuki", modelo: "AX100", precio: 2000000, activo: true, imagen: "Moto8.png", tipo: "moto" },
    { marca: "Yamaha", modelo: "FZ-X", precio: 6000000, activo: true, imagen: "Moto9.png", tipo: "moto" },
    { marca: "Honda", modelo: "CBR600RR", precio: 39000000, activo: true, imagen: "Moto10.jpeg", tipo: "moto" }
];

async function poblarBaseDeDatos() {
    try {
        await conexion.sync();
        
        console.log("Inyectando catálogo unificado de vehículos...");
        await Vehiculo.bulkCreate(vehiculosIniciales);
        
        console.log("La base de datos ya tiene los vehículos iniciales cargados con éxito.");
        process.exit(0); 
    } catch (error) {
        console.error("Hubo un error al poblar la base de datos:", error);
        process.exit(1); 
    }
}

poblarBaseDeDatos();