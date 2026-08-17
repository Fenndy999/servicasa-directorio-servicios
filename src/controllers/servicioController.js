const Servicio = require('../models/servicioModel');

const obtenerServicios = async (req, res) => {
    try {
        const servicios = await Servicio.find().sort({ createdAt: -1 });

        res.status(200).json(servicios);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los servicios'
        });
    }
};


const obtenerServicioPorId = async (req, res) => {
    try {
        const servicio = await Servicio.findById(req.params.id);

        if (!servicio) {
            return res.status(404).json({
                mensaje: 'Servicio no encontrado'
            });
        }

        res.status(200).json(servicio);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al buscar el servicio'
        });
    }
};


const crearServicio = async (req, res) => {
    try {

        const nuevoServicio = new Servicio(req.body);

        const servicioGuardado = await nuevoServicio.save();

        res.status(201).json(servicioGuardado);

    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al crear el servicio',
            error: error.message
        });
    }
};


const actualizarServicio = async (req, res) => {
    try {

        const servicio = await Servicio.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!servicio) {
            return res.status(404).json({
                mensaje: 'Servicio no encontrado'
            });
        }

        res.status(200).json(servicio);

    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al actualizar el servicio'
        });
    }
};


const eliminarServicio = async (req, res) => {
    try {

        const servicio = await Servicio.findByIdAndDelete(req.params.id);

        if (!servicio) {
            return res.status(404).json({
                mensaje: 'Servicio no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Servicio eliminado correctamente'
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar el servicio'
        });
    }
};


const buscarServicios = async (req, res) => {
    try {

        const termino = req.query.q || '';

        const servicios = await Servicio.find({
            $or: [
                {
                    nombre: {
                        $regex: termino,
                        $options: 'i'
                    }
                },
                {
                    servicio: {
                        $regex: termino,
                        $options: 'i'
                    }
                }
            ]
        });

        res.status(200).json(servicios);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al realizar la búsqueda'
        });
    }
};


module.exports = {
    obtenerServicios,
    obtenerServicioPorId,
    crearServicio,
    actualizarServicio,
    eliminarServicio,
    buscarServicios
};