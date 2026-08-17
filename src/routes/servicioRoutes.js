const express = require('express');

const {
    obtenerServicios,
    obtenerServicioPorId,
    crearServicio,
    actualizarServicio,
    eliminarServicio,
    buscarServicios
} = require('../controllers/servicioController');

const router = express.Router();

router.get('/buscar', buscarServicios);

router.get('/', obtenerServicios);

router.get('/:id', obtenerServicioPorId);

router.post('/', crearServicio);

router.put('/:id', actualizarServicio);

router.delete('/:id', eliminarServicio);

module.exports = router;