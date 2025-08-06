const pool = require('../config/db');

// Crear dentista
const createDentista = async (dentista) => {
  const { name, email, password, speciality, licence } = dentista;

  const [result] = await pool.query(
    'INSERT INTO dentista (name, email, password, speciality, licence) VALUES (?, ?, ?, ?, ?)',
    [name, email, password, speciality, licence]
  );

  return {
    id: result.insertId,
    name,
    email,
    speciality,
    licence
  };
};

// Obtener dentista por email
const getDentistaByEmail = async (email) => {
  const [rows] = await pool.query(
    'SELECT * FROM dentista WHERE email = ?',
    [email]
  );
  return rows[0]; // Devuelve undefined si no existe
};

// Verificar si el dentista existe por email
const dentistaExists = async (email) => {
  const [rows] = await pool.query(
    'SELECT COUNT(*) AS count FROM dentista WHERE email = ?',
    [email]
  );
  return rows[0].count > 0;
};

// Obtener dentista por ID
const getDentistaById = async (id) => {
  const [rows] = await pool.query(
    'SELECT * FROM dentista WHERE id = ?',
    [id]
  );
  return rows[0];
};

// Actualizar dentista
const updateDentista = async (id, updatedData) => {
  const { name, email, password, speciality, licence } = updatedData;

  const [result] = await pool.query(
    'UPDATE dentista SET name = ?, email = ?, password = ?, speciality = ?, licence = ? WHERE id = ?',
    [name, email, password, speciality, licence, id]
  );

  return result.affectedRows > 0;
};

// Eliminar dentista
const deleteDentista = async (id) => {
  const [result] = await pool.query(
    'DELETE FROM dentista WHERE id = ?',
    [id]
  );
  return result.affectedRows > 0;
};

// Exportación de funciones
module.exports = {
  createDentista,
  getDentistaByEmail,
  dentistaExists,
  getDentistaById,
  updateDentista,
  deleteDentista
};
