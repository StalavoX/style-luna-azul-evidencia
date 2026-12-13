// Controlador para la gestión de clientes de Style Luna Azul
const mongoose = require('mongoose');
const Cliente = require('../models/Cliente');

/**
 * Obtiene todos los clientes registrados en la base de datos.
 * Código HTTP de éxito: 200 OK.
 * Código HTTP de error: 500 Internal Server Error.
 */
const obtenerClientes = async (solicitud, respuesta) => {
    try {
        const listaClientes = await Cliente.find().sort({ createdAt: -1 });

        return respuesta.status(200).json({
            exito: true,
            total: listaClientes.length,
            datos: listaClientes
        });
    } catch (error) {
        console.error('Error al obtener la lista de clientes:', error);
        return respuesta.status(500).json({
            exito: false,
            mensaje: 'Error interno en el servidor al intentar recuperar los clientes.'
        });
    }
};

/**
 * Crea un nuevo cliente en la base de datos.
 * Código HTTP de éxito: 201 Created.
 * Código HTTP de validación: 400 Bad Request.
 * Código HTTP de error: 500 Internal Server Error.
 */
const crearCliente = async (solicitud, respuesta) => {
    try {
        const { nombre, correo, telefono, estado } = solicitud.body;

        if (!nombre || !correo || !telefono) {
            return respuesta.status(400).json({
                exito: false,
                mensaje: 'Complete los campos obligatorios: nombre, correo y telefono.'
            });
        }

        const nuevoCliente = new Cliente({
            nombre,
            correo,
            telefono,
            estado: typeof estado === 'boolean' ? estado : true
        });

        const clienteGuardado = await nuevoCliente.save();

        return respuesta.status(201).json({
            exito: true,
            mensaje: 'Cliente registrado exitosamente en Style Luna Azul.',
            datos: clienteGuardado
        });
    } catch (error) {
        console.error('Error al registrar el cliente:', error);

        if (error.code === 11000) {
            return respuesta.status(400).json({
                exito: false,
                mensaje: 'Ya existe un cliente registrado con ese correo electrónico.'
            });
        }

        if (error.name === 'ValidationError') {
            return respuesta.status(400).json({
                exito: false,
                mensaje: 'Error de validación en los datos del cliente.'
            });
        }

        return respuesta.status(500).json({
            exito: false,
            mensaje: 'Error interno en el servidor al intentar registrar el cliente.'
        });
    }
};

/**
 * Actualiza los datos de un cliente existente mediante su ID.
 * Código HTTP de éxito: 200 OK.
 * Código HTTP de validación: 400 Bad Request.
 * Código HTTP de no encontrado: 404 Not Found.
 * Código HTTP de error: 500 Internal Server Error.
 */
const actualizarCliente = async (solicitud, respuesta) => {
    try {
        const { id } = solicitud.params;
        const camposPermitidos = ['nombre', 'correo', 'telefono', 'estado'];
        const datosActualizacion = Object.fromEntries(
            Object.entries(solicitud.body || {}).filter(([campo]) => camposPermitidos.includes(campo))
        );

        if (Object.keys(datosActualizacion).length === 0) {
            return respuesta.status(400).json({
                exito: false,
                mensaje: 'No se proporcionaron campos válidos para actualizar.'
            });
        }

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return respuesta.status(400).json({
                exito: false,
                mensaje: 'El identificador proporcionado no tiene un formato válido de MongoDB.'
            });
        }

        const clienteActualizado = await Cliente.findByIdAndUpdate(
            id,
            datosActualizacion,
            { new: true, runValidators: true }
        );

        if (!clienteActualizado) {
            return respuesta.status(404).json({
                exito: false,
                mensaje: `No se encontró ningún cliente con el ID: ${id}`
            });
        }

        return respuesta.status(200).json({
            exito: true,
            mensaje: 'Cliente actualizado exitosamente.',
            datos: clienteActualizado
        });
    } catch (error) {
        console.error('Error al actualizar el cliente:', error);

        if (error.code === 11000) {
            return respuesta.status(400).json({
                exito: false,
                mensaje: 'Ya existe otro cliente registrado con ese correo electrónico.'
            });
        }

        if (error.name === 'ValidationError') {
            return respuesta.status(400).json({
                exito: false,
                mensaje: 'Error de validación al intentar actualizar el cliente.'
            });
        }

        return respuesta.status(500).json({
            exito: false,
            mensaje: 'Error interno en el servidor al intentar actualizar el cliente.'
        });
    }
};

/**
 * Elimina un cliente de la base de datos mediante su ID.
 * Código HTTP de éxito: 200 OK.
 * Código HTTP de validación: 400 Bad Request.
 * Código HTTP de no encontrado: 404 Not Found.
 * Código HTTP de error: 500 Internal Server Error.
 */
const eliminarCliente = async (solicitud, respuesta) => {
    try {
        const { id } = solicitud.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return respuesta.status(400).json({
                exito: false,
                mensaje: 'El identificador proporcionado no tiene un formato válido de MongoDB.'
            });
        }

        const clienteEliminado = await Cliente.findByIdAndDelete(id);

        if (!clienteEliminado) {
            return respuesta.status(404).json({
                exito: false,
                mensaje: `No se encontró ningún cliente con el ID: ${id} para eliminar.`
            });
        }

        return respuesta.status(200).json({
            exito: true,
            mensaje: 'Cliente eliminado correctamente del sistema.',
            datos: { id: clienteEliminado._id }
        });
    } catch (error) {
        console.error('Error al eliminar el cliente:', error);
        return respuesta.status(500).json({
            exito: false,
            mensaje: 'Error interno en el servidor al intentar eliminar el cliente.'
        });
    }
};

module.exports = {
    obtenerClientes,
    crearCliente,
    actualizarCliente,
    eliminarCliente
};
