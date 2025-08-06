const dentistaModel = require('../models/dentistaModel');
const bcrypt = require('bcrypt');

const registerDentista = async (req, res) => {
  const { name, email, password, speciality, licence } = req.body;

  // Validar campos
  if (!name || !email || !password || !speciality || !licence) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  try {
    // Encriptar la contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear dentista
    const newDentista = await dentistaModel.createDentista({
      name,
      email,
      password: hashedPassword,
      speciality,
      licence
    });

    res.status(201).json(newDentista);
  } catch (error) {
    console.error(error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'El email ya está registrado' });
    }
    res.status(500).json({ error: 'Error al crear el usuario' });
  }
};

module.exports = {
  registerDentista
};
