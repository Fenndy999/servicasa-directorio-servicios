require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const conectarDB = require('./src/config/database');

const servicioRoutes = require('./src/routes/servicioRoutes');

const app = express();

conectarDB();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));

app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/servicios', servicioRoutes);

app.get('/api', (req, res) => {
    res.json({
        mensaje: 'API Directorio de Servicios funcionando'
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});