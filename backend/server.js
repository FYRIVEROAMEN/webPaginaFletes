require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Endpoint básico para recibir los mensajes del formulario
app.post('/api/contact', (req, res) => {
  const { nombre, telefono, mensaje } = req.body;
  
  if (!nombre || !telefono || !mensaje) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  // Acá en el futuro se enviaría el mail con nodemailer o similares.
  console.log('Nuevo mensaje de contacto recibido:');
  console.log(`Nombre: ${nombre}`);
  console.log(`Teléfono: ${telefono}`);
  console.log(`Mensaje: ${mensaje}`);

  // Simulación de demora exitosa
  setTimeout(() => {
    res.status(200).json({ success: true, message: 'Mensaje recibido correctamente' });
  }, 1000);
});

app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
