// Componente para visualizar y administrar el listado de citas registradas

const estilosBadgeEstado = {
    Confirmada: 'bg-blue-100 text-blue-800 border-blue-200',
    Completada: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    Cancelada: 'bg-rose-100 text-rose-800 border-rose-200',
    Pendiente: 'bg-amber-100 text-amber-800 border-amber-200'
};

/**
 * Renderiza la tabla de citas con acciones de edición, eliminación y recarga.
 * @param {Object} props - Propiedades recibidas desde App.jsx.
 */
function CitaList({ citas, cargando, onEditarCita, onEliminarCita, onRecargar }) {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-lg font-semibold text-slate-800">Agenda de Citas Registradas</h2>
                    <p className="text-xs text-slate-500">
                        Visualice, actualice o elimine las citas programadas en el salón.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                        Total: <span className="ml-1 font-bold">{citas.length}</span>
                    </span>
                    <button
                        type="button"
                        onClick={onRecargar}
                        disabled={cargando}
                        title="Refrescar lista de citas"
                        className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-lg border border-slate-200 transition cursor-pointer"
                    >
                        Refrescar
                    </button>
                </div>
            </div>

            {cargando ? (
                <div className="text-center py-12 px-4">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-600 border-r-transparent mb-3" />
                    <p className="text-xs text-slate-500 font-medium">
                        Cargando citas desde la base de datos...
                    </p>
                </div>
            ) : citas.length === 0 ? (
                <div className="text-center py-12 px-4">
                    <h3 className="text-base font-semibold text-slate-700">No hay citas registradas</h3>
                    <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                        Utilice el formulario de la izquierda para programar la primera cita en Style Luna Azul.
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-600">
                        <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500 border-b border-slate-200">
                            <tr>
                                <th scope="col" className="px-6 py-3">Cliente</th>
                                <th scope="col" className="px-6 py-3">Servicio</th>
                                <th scope="col" className="px-6 py-3">Fecha</th>
                                <th scope="col" className="px-6 py-3">Hora</th>
                                <th scope="col" className="px-6 py-3">Estado</th>
                                <th scope="col" className="px-6 py-3 text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {citas.map((cita) => {
                                const badgeClase =
                                    estilosBadgeEstado[cita.estado] ||
                                    'bg-amber-100 text-amber-800 border-amber-200';

                                return (
                                    <tr key={cita._id || cita.id} className="hover:bg-slate-50 transition">
                                        <td className="px-6 py-4 font-medium text-slate-900 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-xs uppercase">
                                                    {cita.nombreCliente ? cita.nombreCliente.charAt(0) : 'C'}
                                                </div>
                                                <span>{cita.nombreCliente}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-slate-700 font-medium">{cita.servicio}</td>
                                        <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{cita.fechaCita}</td>
                                        <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{cita.horaCita}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span
                                                className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${badgeClase}`}
                                            >
                                                {cita.estado}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center whitespace-nowrap">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => onEditarCita(cita)}
                                                    className="px-2.5 py-1 text-xs font-medium text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg border border-blue-200 transition cursor-pointer"
                                                >
                                                    Editar
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => onEliminarCita(cita)}
                                                    className="px-2.5 py-1 text-xs font-medium text-rose-600 hover:text-rose-800 hover:bg-rose-50 rounded-lg border border-rose-200 transition cursor-pointer"
                                                >
                                                    Eliminar
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default CitaList;
