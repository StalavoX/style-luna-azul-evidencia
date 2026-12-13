// Servicio Front-End para consumir los endpoints CRUD de /api/clientes
import { procesarRespuesta } from './httpHelper';

const urlApiClientes = '/api/clientes';

/**
 * Obtiene el listado completo de clientes desde el servidor (GET).
 */
export const obtenerClientes = async () => {
    const respuesta = await fetch(urlApiClientes);
    return procesarRespuesta(respuesta, 'No fue posible consultar los clientes.');
};

/**
 * Crea un nuevo cliente en la base de datos (POST).
 * @param {Object} datosCliente - Datos del cliente a registrar.
 */
export const crearCliente = async (datosCliente) => {
    const respuesta = await fetch(urlApiClientes, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(datosCliente)
    });
    return procesarRespuesta(respuesta, 'No fue posible registrar el cliente.');
};

/**
 * Actualiza un cliente existente según su identificador (PUT).
 * @param {string} id - Identificador único del cliente.
 * @param {Object} datosCliente - Campos actualizados del cliente.
 */
export const actualizarCliente = async (id, datosCliente) => {
    const respuesta = await fetch(`${urlApiClientes}/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(datosCliente)
    });
    return procesarRespuesta(respuesta, 'No fue posible actualizar el cliente.');
};

/**
 * Elimina un cliente por su identificador único (DELETE).
 * @param {string} id - Identificador único del cliente.
 */
export const eliminarCliente = async (id) => {
    const respuesta = await fetch(`${urlApiClientes}/${encodeURIComponent(id)}`, {
        method: 'DELETE'
    });
    return procesarRespuesta(respuesta, 'No fue posible eliminar el cliente.');
};
