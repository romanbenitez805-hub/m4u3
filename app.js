// Importar Express
const express = require('express');
const app = express();

// puerto
const PORT = 3000;

// Ruta 1: raíz
app.get('/', (req, res) => {
  res.send('¡Bienvenido a mi aplicación Express!');
});

// Ruta 2: información
app.get('/info', (req, res) => {
  res.json({
    mensaje: 'Esta es la ruta de información',
    version: '1.0.0'
  });
});

// Ruta 3: contacto
app.get('/contacto', (req, res) => {
  res.send('<h1>Página de contacto</h1><p>Escríbenos a contacto@ejemplo.com</p>');
});

// servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});


