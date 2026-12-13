// Componente de formulario controlado para registrar y editar clientes en Style Luna Azul
import { useEffect, useState } from 'react';

const estadoInicialFormulario = {
    nombre: '',
    correo: '',
    telefono: '',
    estado: true
};

/**
 * Formulario controlado para crear o actualizar clientes.
 * @param {Object} props - Propiedades recibidas desde App.jsx.
 */
function ClienteForm({ clienteEnEdicion, onGuardarCliente, onCancelarEdicion, guardando }) {
    const [formulario, setFormulario] = useState(estadoInicialFormulario);
    const [errorLocal, setErrorLocal] = useState('');

    const esEdicion = Boolean(clienteEnEdicion);

    // Sincroniza los campos del formulario cuando se selecciona un cliente para editar
    useEffect(() => {
        if (clienteEnEdicion) {
            setFormulario({
                nombre: clienteEnEdicion.nombre || '',
                correo: clienteEnEdicion.correo || '',
                telefono: clienteEnEdicion.telefono || '',
                estado: typeof clienteEnEdicion.estado === 'boolean' ? clienteEnEdicion.estado : true
            });
            setErrorLocal('');
        } else {
            setFormulario(estadoInicialFormulario);
            setErrorLocal('');
        }
    }, [clienteEnEdicion]);

    // Actualiza el estado del campo modificado de forma controlada
    const manejarCambio = (evento) => {
        const { name, value } = evento.target;
        setFormulario((estadoPrevio) => ({
            ...estadoPrevio,
            [name]: name === 'estado' ? value === 'true' : value
        }));
    };

    // Procesa el envío validando formatos antes de invocar al componente padre
    const manejarEnvio = async (evento) => {
        evento.preventDefault();
        setErrorLocal('');

        const datosLimpios = {
            nombre: formulario.nombre.trim(),
            correo: formulario.correo.trim().toLowerCase(),
            telefono: formulario.telefono.trim(),
            estado: formulario.estado
        };

        if (datosLimpios.nombre.length < 2) {
            setErrorLocal('El nombre completo debe tener al menos 2 caracteres.');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datosLimpios.correo)) {
            setErrorLocal('Ingrese un correo electrónico válido.');
            return;
        }

        if (!/^[0-9]{7,15}$/.test(datosLimpios.telefono)) {
            setErrorLocal('El teléfono debe contener solo números (entre 7 y 15 dígitos).');
            return;
        }

        const guardadoExitoso = await onGuardarCliente(datosLimpios);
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
                        {esEdicion ? 'Editar Cliente' : 'Registrar Nuevo Cliente'}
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
                        htmlFor="nombreClienteRegistro"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1"
                    >
                        Nombre Completo <span className="text-rose-500">*</span>
                    </label>
                    <input
                        id="nombreClienteRegistro"
                        name="nombre"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        value={formulario.nombre}
                        onChange={manejarCambio}
                        placeholder="Ej. Julio César Porras"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    />
                </div>

                <div>
                    <label
                        htmlFor="correoCliente"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1"
                    >
                        Correo Electrónico <span className="text-rose-500">*</span>
                    </label>
                    <input
                        id="correoCliente"
                        name="correo"
                        type="email"
                        required
                        maxLength={120}
                        value={formulario.correo}
                        onChange={manejarCambio}
                        placeholder="cliente@correo.com"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    />
                </div>

                <div>
                    <label
                        htmlFor="telefonoCliente"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1"
                    >
                        Teléfono <span className="text-rose-500">*</span>
                    </label>
                    <input
                        id="telefonoCliente"
                        name="telefono"
                        type="tel"
                        required
                        minLength={7}
                        maxLength={15}
                        pattern="[0-9]{7,15}"
                        title="Ingrese únicamente entre 7 y 15 dígitos numéricos."
                        value={formulario.telefono}
                        onChange={manejarCambio}
                        placeholder="3112223344"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    />
                </div>

                <div>
                    <label
                        htmlFor="estadoCliente"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1"
                    >
                        Estado <span className="text-rose-500">*</span>
                    </label>
                    <select
                        id="estadoCliente"
                        name="estado"
                        required
                        value={String(formulario.estado)}
                        onChange={manejarCambio}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
                    >
                        <option value="true">Activo</option>
                        <option value="false">Inactivo</option>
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
                              ? 'Actualizar Cliente'
                              : 'Guardar Cliente'}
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

export default ClienteForm;
