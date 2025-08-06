const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const dentistaModel = require('../models/dentistaModel'); // nombre corregido aquí

const loginDentista = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Buscar al dentista por correo electrónico
        const dentista = await dentistaModel.getDentistaByEmail(email);
        if (!dentista) {
            return res.status(400).json({ message: 'Credenciales inválidas (email no encontrado)' });
        }

        // Verificar la contraseña
        const isPasswordValid = await bcrypt.compare(password, dentista.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Credenciales inválidas (contraseña incorrecta)' });
        }

        // Generar el token JWT
        const token = jwt.sign(
            { id: dentista.id, email: dentista.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({ token });
    } catch (error) {
        console.error('Error al iniciar sesión del dentista:', error);
        res.status(500).json({ message: 'Error al iniciar sesión' });
    }
};

module.exports = {
    loginDentista
};
