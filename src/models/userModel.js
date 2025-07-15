const pool = require('../config/db');

// Crear User
const createUser = async (user) => {
  const { username, email, password } = user;
  const [result] = await pool.query(
    'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
    [username, email, password]
  );
  return { id: result.insertId, username, email };
};

// Obtener usuario por email()
const getUserByEmail = async (email) => {
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
};

// Verificar si el usuario existe
const userExists = async (email) => {
  const [rows] = await pool.query('SELECT COUNT(*) as count FROM users WHERE email = ?', [email]);
  return rows[0].count > 0;
};

// Obtener usuario por ID
const getUserById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
  return rows[0];
};

// Actualizar usuario
const updateUser = async (id, user) => {
  const { username, email, password } = user;
  const [result] = await pool.query(
    'UPDATE users SET username = ?, email = ?, password = ? WHERE id = ?',
    [username, email, password, id]
  );
  return result.affectedRows > 0;
};

// Eliminar usuario
const deleteUser = async (id) => {
  const [result] = await pool.query('DELETE FROM users WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

module.exports = {
  createUser,
  getUserByEmail,
  userExists,
  getUserById,
  updateUser,
  deleteUser
};
