// Modelo de datos Mongoose para la entidad Cliente de Style Luna Azul
const mongoose = require('mongoose');

/**
 * Esquema de Mongoose que define los atributos, tipos de datos y reglas
 * de validación para los clientes registrados en Style Luna Azul.
 */
const ClienteSchema = new mongoose.Schema(
    {
        nombre: {
            type: String,
            required: [true, 'El nombre del cliente es obligatorio.'],
            trim: true,
            minlength: [2, 'El nombre del cliente debe tener al menos 2 caracteres.'],
            maxlength: [100, 'El nombre del cliente no puede superar los 100 caracteres.']
        },
        correo: {
            type: String,
            required: [true, 'El correo electrónico es obligatorio.'],
            unique: true,
            trim: true,
            lowercase: true,
            maxlength: [120, 'El correo no puede superar los 120 caracteres.'],
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'El correo electrónico no tiene un formato válido.']
        },
        telefono: {
            type: String,
            required: [true, 'El número de teléfono es obligatorio.'],
            trim: true,
            match: [/^[0-9]{7,15}$/, 'El teléfono debe contener únicamente entre 7 y 15 dígitos numéricos.']
        },
        estado: {
            type: Boolean,
            default: true
        }
    },
    {
        // Genera de forma automática los campos de auditoría createdAt y updatedAt
        timestamps: true
    }
);

// Definición del modelo en UpperCamelCase
const Cliente = mongoose.model('Cliente', ClienteSchema);

module.exports = Cliente;
