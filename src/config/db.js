const mysql = require('mysql2/promise'); 
require('dotenv').config();

const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME } = process.env;



const pool = mysql.createPool({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME
  
});

// Verificar conexión inicial
(async () => {
    try {
        const connection = await pool.getConnection();
        console.log(' Conexión establecida a la base de datos MySQL');
        connection.release();
    } catch (error) {
        console.error(' Error al conectar a la base de datos MySQL:', error.message);
    }
})();

module.exports = pool;
