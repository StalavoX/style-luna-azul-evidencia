// Definición de rutas del API REST para la entidad Cliente
const express = require('express');
const router = express.Router();
const {
    obtenerClientes,
    crearCliente,
    actualizarCliente,
    eliminarCliente
} = require('../controllers/clienteController');

/**
 * Rutas para el recurso /api/clientes
 */

// GET /api/clientes - Obtiene todos los clientes
router.get('/', obtenerClientes);

// POST /api/clientes - Registra un nuevo cliente
router.post('/', crearCliente);

// PUT /api/clientes/:id - Actualiza los datos de un cliente existente
router.put('/:id', actualizarCliente);

// DELETE /api/clientes/:id - Elimina un cliente por su ID
router.delete('/:id', eliminarCliente);

module.exports = router;
