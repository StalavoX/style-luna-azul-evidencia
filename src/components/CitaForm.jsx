// Componente de formulario controlado para crear y editar citas en Style Luna Azul
import { useEffect, useState } from 'react';

const serviciosDisponibles = [
    'Corte de Cabello y Estilo',
    'Tintura, Balayage y Mechas',
    'Manicure y Pedicure Spa',
    'Tratamiento Capilar y Keratina',
    'Maquillaje Profesional y Peinado',
    'Perfilado de Barba y Spa Facial'
];

const estadosCita = ['Pendiente', 'Confirmada', 'Completada', 'Cancelada'];

const estadoInicialFormulario = {
    nombreCliente: '',
    servicio: '',
    fechaCita: '',
    horaCita: '',
    estado: 'Pendiente'
};

/**
 * Formulario controlado para agendar o actualizar citas.
 * @param {Object} props - Propiedades recibidas desde App.jsx.
 */
function CitaForm({ citaEnEdicion, onGuardarCita, onCancelarEdicion, guardando }) {
    const [formulario, setFormulario] = useState(estadoInicialFormulario);
    const [errorLocal, setErrorLocal] = useState('');

    const fechaMinima = new Date().toLocaleDateString('en-CA');
    const esEdicion = Boolean(citaEnEdicion);

    // Sincroniza los campos del formulario cuando se selecciona una cita para editar
    useEffect(() => {
        if (citaEnEdicion) {
            setFormulario({
                nombreCliente: citaEnEdicion.nombreCliente || '',
                servicio: citaEnEdicion.servicio || '',
                fechaCita: citaEnEdicion.fechaCita || '',
                horaCita: citaEnEdicion.horaCita || '',
                estado: citaEnEdicion.estado || 'Pendiente'
            });
            setErrorLocal('');
        } else {
            setFormulario(estadoInicialFormulario);
            setErrorLocal('');
        }
    }, [citaEnEdicion]);

    // Actualiza el estado del campo modificado de forma controlada
    const manejarCambio = (evento) => {
        const { name, value } = evento.target;
        setFormulario((estadoPrevio) => ({
            ...estadoPrevio,
            [name]: value
        }));
    };

    // Procesa el envío validando los datos antes de invocar al componente padre
    const manejarEnvio = async (evento) => {
        evento.preventDefault();
        setErrorLocal('');

        const datosLimpios = {
            nombreCliente: formulario.nombreCliente.trim(),
            servicio: formulario.servicio.trim(),
            fechaCita: formulario.fechaCita.trim(),
            horaCita: formulario.horaCita.trim(),
            estado: formulario.estado
        };

        if (datosLimpios.nombreCliente.length < 2) {
            setErrorLocal('El nombre del cliente debe tener al menos 2 caracteres.');
            return;
        }

        if (!datosLimpios.servicio || !datosLimpios.fechaCita || !datosLimpios.horaCita) {
            setErrorLocal('Complete todos los campos obligatorios de la cita.');
            return;
        }

        const guardadoExitoso = await onGuardarCita(datosLimpios);
        if (guardadoExitoso && !esEdicion) {
            setFormulario(estadoInicialFormulario);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sticky top-24">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                    <span
                        className={`w-3 h-3 rounded-full animate-pulse ${
                            esEdicion ? 'bg-amber-500' : 'bg-blue-600'
                        }`}
                    />
                    <h2 className="text-lg font-semibold text-slate-800">
                        {esEdicion ? 'Editar Cita Agendada' : 'Agendar Nueva Cita'}
                    </h2>
                </div>
                {esEdicion && (
                    <span className="text-xs text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded font-mono">
                        Modo Edición
                    </span>
                )}
            </div>

            {errorLocal && (
                <div className="mb-4 p-3 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-xs font-medium">
                    {errorLocal}
                </div>
            )}

            <form onSubmit={manejarEnvio} className="space-y-4">
                <div>
                    <label
                        htmlFor="nombreCliente"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1"
                    >
                        Nombre del Cliente <span className="text-rose-500">*</span>
                    </label>
                    <input
                        id="nombreCliente"
                        name="nombreCliente"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        value={formulario.nombreCliente}
                        onChange={manejarCambio}
                        placeholder="Ej. Laura Marcela Gómez"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    />
                </div>

                <div>
                    <label
                        htmlFor="servicio"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1"
                    >
                        Servicio Solicitado <span className="text-rose-500">*</span>
                    </label>
                    <select
                        id="servicio"
                        name="servicio"
                        required
                        value={formulario.servicio}
                        onChange={manejarCambio}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
                    >
                        <option value="" disabled>
                            Seleccione un servicio
                        </option>
                        {serviciosDisponibles.map((servicioOpcion) => (
                            <option key={servicioOpcion} value={servicioOpcion}>
                                {servicioOpcion}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="fechaCita"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1"
                    >
                        Fecha de la Cita <span className="text-rose-500">*</span>
                    </label>
                    <input
                        id="fechaCita"
                        name="fechaCita"
                        type="date"
                        required
                        min={fechaMinima}
                        value={formulario.fechaCita}
                        onChange={manejarCambio}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    />
                </div>

                <div>
                    <label
                        htmlFor="horaCita"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1"
                    >
                        Hora de la Cita <span className="text-rose-500">*</span>
                    </label>
                    <input
                        id="horaCita"
                        name="horaCita"
                        type="time"
                        required
                        value={formulario.horaCita}
                        onChange={manejarCambio}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    />
                </div>

                <div>
                    <label
                        htmlFor="estadoCita"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1"
                    >
                        Estado de la Cita <span className="text-rose-500">*</span>
                    </label>
                    <select
                        id="estadoCita"
                        name="estado"
                        required
                        value={formulario.estado}
                        onChange={manejarCambio}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
                    >
                        {estadosCita.map((estadoOpcion) => (
                            <option key={estadoOpcion} value={estadoOpcion}>
                                {estadoOpcion}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                    <button
                        type="submit"
                        disabled={guardando}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2.5 px-4 rounded-lg shadow-sm transition text-sm cursor-pointer"
                    >
                        {guardando
                            ? esEdicion
                                ? 'Actualizando...'
                                : 'Guardando...'
                            : esEdicion
                              ? 'Actualizar Cita'
                              : 'Guardar Cita'}
                    </button>

                    {esEdicion && (
                        <button
                            type="button"
                            onClick={onCancelarEdicion}
                            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2 px-4 rounded-lg transition text-sm cursor-pointer"
                        >
                            Cancelar Edición
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}

export default CitaForm;
