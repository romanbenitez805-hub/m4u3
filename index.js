
const express = require("express");
const app = express();

// Ruta 1: Página principal
app.get("/", (req, res) => {
  res.send("Bienvenido a ROMEOCUTE ✨");
});

// Ruta 2: Productos
app.get("/productos", (req, res) => {
  res.send("Aquí verás nuestra colección de productos 🧥👟");
});

// Ruta 3: Contacto
app.get("/contacto", (req, res) => {
  res.send("Formulario de contacto: envíanos tu mensaje 📩");
});

// Servidor escuchando en puerto 3000
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
