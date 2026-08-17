const mongoose = require('mongoose');

const servicioSchema = new mongoose.Schema(
    {
        nombre: {
            type: String,
            required: true,
            trim: true
        },

        telefono: {
            type: String,
            required: true
        },

        correo: {
            type: String,
            required: true,
            trim: true
        },

        servicio: {
            type: String,
            required: true
        },

        empresa: {
            type: String,
            default: 'Independiente'
        },

        zona: {
            type: String,
            required: true
        },

        notas: {
            type: String,
            default: ''
        }
    },
    {
        timestamps: true
    }
);

const Servicio = mongoose.model('Servicio', servicioSchema);

module.exports = Servicio;