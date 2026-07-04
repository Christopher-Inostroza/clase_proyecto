const mongoose = require('mongoose');

const ProyectoSchema = new mongoose.Schema({
    // Relación 1:N -> Guarda el ID del usuario al que pertenece este proyecto
    usuario: {
        type: String,
        ref: 'Usuario', // Asegúrate de que coincida con el nombre de tu modelo de usuarios
        required: true
    },
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    descripcion: {
        type: String,
        trim: true
    },
    fechaInicio: {
        type: Date,
        required: true
    },
    fechaFin: {
        type: Date
    },
    estado: {
        type: String,
        enum: ['Pendiente', 'En Progreso', 'Completado', 'Cancelado'],
        default: 'Pendiente'
    },
    presupuesto: {
        type: Number,
        min: 0
    },
    prioridad: {
        type: String,
        enum: ['Baja', 'Media', 'Alta'],
        default: 'Media'
    },
    categoria: {
        type: String,
        trim: true
    },
    avance: {
        type: Number,
        min: 0,
        max: 100,
        default: 0 // Porcentaje de avance (0% a 100%)
    }
}, {
    timestamps: true // Genera automáticamentecreatedAt y updatedAt
});

module.exports = mongoose.model('Proyecto', ProyectoSchema);