const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 🔐 Middleware
app.use(cors({
  origin: 'http://localhost:5173', // Asegúrate que sea el mismo puerto que tu frontend React
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.json()); // Para leer JSON del body

// 📦 Rutas de la API

// Tareas
const taskRoutes = require('./routes/taskRoutes');
app.use('/api/tasks', taskRoutes);

// Usuarios (registro)
const userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);

// Autenticación de usuarios
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// Dentistas (registro + login)
const dentistaRoutes = require('./routes/dentistaRoutes');
app.use('/api/dentista', dentistaRoutes); // <- Esto hace que /api/dentista/login y /api/dentista/register funcionen

// 🚀 Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en puerto: ${PORT}`);
});
