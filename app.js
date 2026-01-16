const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const contactRoutes = require('./routes/contact');
const uploadRoutes = require('./routes/upload.routes');



app.use(cors());
app.use(bodyParser.json());

// Ruta para formulario
app.use('/contact', contactRoutes);
app.use('/api', uploadRoutes);


module.exports = app;
