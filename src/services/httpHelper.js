// Utilidad compartida para procesar respuestas JSON y errores de la API REST

/**
 * Valida la respuesta HTTP de fetch y verifica los indicadores de error del backend.
 * @param {Response} respuesta - Objeto Response devuelto por fetch.
 * @param {string} mensajeErrorDefecto - Mensaje de respaldo si el servidor no envía detalle.
 * @returns {Promise<Object>} Cuerpo JSON validado de la respuesta.
 */
export const procesarRespuesta = async (respuesta, mensajeErrorDefecto) => {
    let resultado = {};

    try {
        resultado = await respuesta.json();
    } catch {
        resultado = {};
    }

    if (!respuesta.ok || resultado.exito === false || resultado.success === false) {
        throw new Error(resultado.mensaje || mensajeErrorDefecto);
    }

    return resultado;
};
