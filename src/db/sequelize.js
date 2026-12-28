import { Sequelize } from 'sequelize';

const db_uri = process.env.DB_URI;
const conexion = new Sequelize(db_uri);

export default conexion;