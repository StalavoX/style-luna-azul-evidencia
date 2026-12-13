// Componente raíz de la aplicación Front-End de Style Luna Azul en React JS
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import CitaForm from './components/CitaForm';
import CitaList from './components/CitaList';
import ClienteForm from './components/ClienteForm';
import ClienteList from './components/ClienteList';
import {
    obtenerCitas,
    crearCita,
    actualizarCita,
    eliminarCita
} from './services/citaService';
import {
    obtenerClientes,
    crearCliente,
    actualizarCliente,
    eliminarCliente
} from './services/clienteService';

/**
 * Orquesta el estado global de citas, clientes, notificaciones y módulo activo.
 */
function App() {
    const [moduloActivo, setModuloActivo] = useState('citas');

    // Estados del módulo de Citas
    const [citas, setCitas] = useState([]);
    const [citaEnEdicion, setCitaEnEdicion] = useState(null);
    const [cargandoCitas, setCargandoCitas] = useState(true);

    // Estados del módulo de Clientes
    const [clientes, setClientes] = useState([]);
    const [clienteEnEdicion, setClienteEnEdicion] = useState(null);
    const [cargandoClientes, setCargandoClientes] = useState(true);

    // Estado de envío de formularios y alertas visuales
    const [guardando, setGuardando] = useState(false);
    const [alerta, setAlerta] = useState({ visible: false, tipo: 'exito', mensaje: '' });

    // Muestra una notificación temporal al usuario
    const mostrarAlerta = (mensaje, tipo = 'exito') => {
        setAlerta({ visible: true, tipo, mensaje });
    };

    // Consulta la lista de citas desde la API REST
    const cargarCitas = async () => {
        setCargandoCitas(true);
        try {
            const resultado = await obtenerCitas();
            setCitas(Array.isArray(resultado.datos) ? resultado.datos : []);
        } catch (error) {
            mostrarAlerta(error.message || 'No fue posible cargar las citas.', 'error');
        } finally {
            setCargandoCitas(false);
        }
    };

    // Consulta la lista de clientes desde la API REST
    const cargarClientes = async () => {
        setCargandoClientes(true);
        try {
            const resultado = await obtenerClientes();
            setClientes(Array.isArray(resultado.datos) ? resultado.datos : []);
        } catch (error) {
            mostrarAlerta(error.message || 'No fue posible cargar los clientes.', 'error');
        } finally {
            setCargandoClientes(false);
        }
    };

    // Carga inicial de citas y clientes al montar la aplicación
    useEffect(() => {
        cargarCitas();
        cargarClientes();
    }, []);

    // Oculta automáticamente la alerta después de unos segundos
    useEffect(() => {
        if (!alerta.visible) {
            return undefined;
        }
        const temporizador = setTimeout(() => {
            setAlerta((estadoPrevio) => ({ ...estadoPrevio, visible: false }));
        }, 4500);
        return () => clearTimeout(temporizador);
    }, [alerta.visible]);

    // Crea o actualiza una cita según exista citaEnEdicion
    const handleGuardarCita = async (datosCita) => {
        setGuardando(true);
        try {
            let resultado;
            if (citaEnEdicion) {
                const idCita = citaEnEdicion._id || citaEnEdicion.id;
                resultado = await actualizarCita(idCita, datosCita);
                setCitaEnEdicion(null);
            } else {
                resultado = await crearCita(datosCita);
            }

            mostrarAlerta(resultado.mensaje || 'Cita guardada correctamente.', 'exito');
            await cargarCitas();
            return true;
        } catch (error) {
            mostrarAlerta(error.message || 'Error al guardar la cita.', 'error');
            return false;
        } finally {
            setGuardando(false);
        }
    };

    // Elimina una cita previa confirmación del usuario
    const handleEliminarCita = async (cita) => {
        const confirmado = window.confirm(
            `¿Está seguro de eliminar la cita de "${cita.nombreCliente}"?`
        );
        if (!confirmado) {
            return;
        }

        try {
            const idCita = cita._id || cita.id;
            const resultado = await eliminarCita(idCita);
            if (citaEnEdicion && (citaEnEdicion._id || citaEnEdicion.id) === idCita) {
                setCitaEnEdicion(null);
            }
            mostrarAlerta(resultado.mensaje || 'Cita eliminada correctamente.', 'exito');
            await cargarCitas();
        } catch (error) {
            mostrarAlerta(error.message || 'Error al eliminar la cita.', 'error');
        }
    };

    // Crea o actualiza un cliente según exista clienteEnEdicion
    const handleGuardarCliente = async (datosCliente) => {
        setGuardando(true);
        try {
            let resultado;
            if (clienteEnEdicion) {
                const idCliente = clienteEnEdicion._id || clienteEnEdicion.id;
                resultado = await actualizarCliente(idCliente, datosCliente);
                setClienteEnEdicion(null);
            } else {
                resultado = await crearCliente(datosCliente);
            }

            mostrarAlerta(resultado.mensaje || 'Cliente guardado correctamente.', 'exito');
            await cargarClientes();
            return true;
        } catch (error) {
            mostrarAlerta(error.message || 'Error al guardar el cliente.', 'error');
            return false;
        } finally {
            setGuardando(false);
        }
    };

    // Elimina un cliente previa confirmación del usuario
    const handleEliminarCliente = async (cliente) => {
        const confirmado = window.confirm(
            `¿Está seguro de eliminar al cliente "${cliente.nombre}"?`
        );
        if (!confirmado) {
            return;
        }

        try {
            const idCliente = cliente._id || cliente.id;
            const resultado = await eliminarCliente(idCliente);
            if (clienteEnEdicion && (clienteEnEdicion._id || clienteEnEdicion.id) === idCliente) {
                setClienteEnEdicion(null);
            }
            mostrarAlerta(resultado.mensaje || 'Cliente eliminado correctamente.', 'exito');
            await cargarClientes();
        } catch (error) {
            mostrarAlerta(error.message || 'Error al eliminar el cliente.', 'error');
        }
    };

    return (
        <div className="bg-slate-50 text-slate-800 min-h-screen flex flex-col justify-between">
            <Navbar
                moduloActivo={moduloActivo}
                onCambiarModulo={setModuloActivo}
                totalCitas={citas.length}
                totalClientes={clientes.length}
            />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
                {alerta.visible && (
                    <div
                        role="alert"
                        className={`mb-6 p-4 rounded-xl shadow-md flex items-center justify-between border ${
                            alerta.tipo === 'error'
                                ? 'bg-rose-50 text-rose-800 border-rose-200'
                                : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        }`}
                    >
                        <span className="font-medium text-sm">{alerta.mensaje}</span>
                        <button
                            type="button"
                            onClick={() => setAlerta((estadoPrevio) => ({ ...estadoPrevio, visible: false }))}
                            className="text-xs font-semibold px-2 py-1 rounded hover:bg-black/5 cursor-pointer"
                        >
                            Cerrar
                        </button>
                    </div>
                )}

                {moduloActivo === 'citas' ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <section className="lg:col-span-4">
                            <CitaForm
                                citaEnEdicion={citaEnEdicion}
                                onGuardarCita={handleGuardarCita}
                                onCancelarEdicion={() => setCitaEnEdicion(null)}
                                guardando={guardando}
                            />
                        </section>
                        <section className="lg:col-span-8">
                            <CitaList
                                citas={citas}
                                cargando={cargandoCitas}
                                onEditarCita={(cita) => setCitaEnEdicion(cita)}
                                onEliminarCita={handleEliminarCita}
                                onRecargar={cargarCitas}
                            />
                        </section>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <section className="lg:col-span-4">
                            <ClienteForm
                                clienteEnEdicion={clienteEnEdicion}
                                onGuardarCliente={handleGuardarCliente}
                                onCancelarEdicion={() => setClienteEnEdicion(null)}
                                guardando={guardando}
                            />
                        </section>
                        <section className="lg:col-span-8">
                            <ClienteList
                                clientes={clientes}
                                cargando={cargandoClientes}
                                onEditarCliente={(cliente) => setClienteEnEdicion(cliente)}
                                onEliminarCliente={handleEliminarCliente}
                                onRecargar={cargarClientes}
                            />
                        </section>
                    </div>
                )}
            </main>

            <footer className="bg-white border-t border-slate-200 py-6 mt-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
                    <div>
                        <p className="font-medium text-slate-700">
                            Style Luna Azul &copy; 2026 - Sistema Web de Gestión
                        </p>
                        <p>Front-End en React JS + Tailwind CSS conectado con Node.js, Express y MongoDB.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-md">
                            GA7-220501096-AA4-EV03
                        </span>
                        <span>Programa Tecnólogo ADSO - SENA</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;
