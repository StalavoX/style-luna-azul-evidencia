// Servicio Front-End para consumir los endpoints CRUD de /api/citas
import { procesarRespuesta } from './httpHelper';

const urlApiCitas = '/api/citas';

/**
 * Obtiene el listado completo de citas desde el servidor (GET).
 */
export const obtenerCitas = async () => {
    const respuesta = await fetch(urlApiCitas);
    return procesarRespuesta(respuesta, 'No fue posible consultar las citas.');
};

/**
 * Crea una nueva cita en la base de datos (POST).
 * @param {Object} datosCita - Datos de la cita a registrar.
 */
export const crearCita = async (datosCita) => {
    const respuesta = await fetch(urlApiCitas, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(datosCita)
    });
    return procesarRespuesta(respuesta, 'No fue posible registrar la cita.');
};

/**
 * Actualiza una cita existente según su identificador (PUT).
 * @param {string} id - Identificador único de la cita.
 * @param {Object} datosCita - Campos actualizados de la cita.
 */
export const actualizarCita = async (id, datosCita) => {
    const respuesta = await fetch(`${urlApiCitas}/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(datosCita)
    });
    return procesarRespuesta(respuesta, 'No fue posible actualizar la cita.');
};

/**
 * Elimina una cita por su identificador único (DELETE).
 * @param {string} id - Identificador único de la cita.
 */
export const eliminarCita = async (id) => {
    const respuesta = await fetch(`${urlApiCitas}/${encodeURIComponent(id)}`, {
        method: 'DELETE'
    });
    return procesarRespuesta(respuesta, 'No fue posible eliminar la cita.');
};
