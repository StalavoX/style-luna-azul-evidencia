// Componente para visualizar y administrar el listado de clientes de Style Luna Azul

/**
 * Renderiza la tabla de clientes con acciones de edición, eliminación y recarga.
 * @param {Object} props - Propiedades recibidas desde App.jsx.
 */
function ClienteList({ clientes, cargando, onEditarCliente, onEliminarCliente, onRecargar }) {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-lg font-semibold text-slate-800">Directorio de Clientes</h2>
                    <p className="text-xs text-slate-500">
                        Administre los clientes registrados en el sistema de Style Luna Azul.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                        Total: <span className="ml-1 font-bold">{clientes.length}</span>
                    </span>
                    <button
                        type="button"
                        onClick={onRecargar}
                        disabled={cargando}
                        title="Refrescar lista de clientes"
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
                        Cargando clientes desde la base de datos...
                    </p>
                </div>
            ) : clientes.length === 0 ? (
                <div className="text-center py-12 px-4">
                    <h3 className="text-base font-semibold text-slate-700">No hay clientes registrados</h3>
                    <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                        Utilice el formulario de la izquierda para registrar el primer cliente en Style Luna Azul.
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-600">
                        <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500 border-b border-slate-200">
                            <tr>
                                <th scope="col" className="px-6 py-3">Nombre</th>
                                <th scope="col" className="px-6 py-3">Correo</th>
                                <th scope="col" className="px-6 py-3">Teléfono</th>
                                <th scope="col" className="px-6 py-3">Estado</th>
                                <th scope="col" className="px-6 py-3 text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {clientes.map((cliente) => (
                                <tr key={cliente._id || cliente.id} className="hover:bg-slate-50 transition">
                                    <td className="px-6 py-4 font-medium text-slate-900 whitespace-nowrap">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs uppercase">
                                                {cliente.nombre ? cliente.nombre.charAt(0) : 'C'}
                                            </div>
                                            <span>{cliente.nombre}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-700">{cliente.correo}</td>
                                    <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{cliente.telefono}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span
                                            className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${
                                                cliente.estado
                                                    ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                                                    : 'bg-slate-100 text-slate-600 border-slate-200'
                                            }`}
                                        >
                                            {cliente.estado ? 'Activo' : 'Inactivo'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center whitespace-nowrap">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => onEditarCliente(cliente)}
                                                className="px-2.5 py-1 text-xs font-medium text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg border border-blue-200 transition cursor-pointer"
                                            >
                                                Editar
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => onEliminarCliente(cliente)}
                                                className="px-2.5 py-1 text-xs font-medium text-rose-600 hover:text-rose-800 hover:bg-rose-50 rounded-lg border border-rose-200 transition cursor-pointer"
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default ClienteList;
