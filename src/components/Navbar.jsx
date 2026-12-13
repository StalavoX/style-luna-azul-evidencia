// Componente de barra de navegación superior para cambiar entre los módulos de Citas y Clientes

/**
 * Renderiza el encabezado principal de Style Luna Azul y los botones de navegación.
 * @param {Object} props - Propiedades recibidas desde App.jsx.
 */
function Navbar({ moduloActivo, onCambiarModulo, totalCitas, totalClientes }) {
    return (
        <header className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-900 text-white shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-6 h-6"
                            aria-hidden="true"
                        >
                            <path
                                fillRule="evenodd"
                                d="M9.528 1.718a.75.75 0 0 1 .162.819A8.97 8.97 0 0 0 9 6a9 9 0 0 0 9 9 8.97 8.97 0 0 0 3.463-.69.75.75 0 0 1 .981.98 10.503 10.503 0 0 1-9.694 6.46c-5.799 0-10.5-4.7-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 0 1 .818.162Z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </div>
                    <div>
                        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                            Style Luna Azul
                            <span className="text-xs bg-blue-500/30 text-blue-200 border border-blue-400/40 px-2.5 py-0.5 rounded-full font-medium">
                                React JS
                            </span>
                        </h1>
                        <p className="text-xs text-blue-200">
                            Componente Front-End | SENA ADSO - GA7-220501096-AA4-EV03
                        </p>
                    </div>
                </div>

                {/* Navegación entre módulos funcionales */}
                <nav aria-label="Navegación principal" className="flex items-center gap-2 bg-slate-900/50 p-1.5 rounded-xl border border-slate-700/60">
                    <button
                        type="button"
                        onClick={() => onCambiarModulo('citas')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2 cursor-pointer ${
                            moduloActivo === 'citas'
                                ? 'bg-blue-600 text-white shadow'
                                : 'text-blue-200 hover:bg-slate-800/70 hover:text-white'
                        }`}
                    >
                        <span>Gestión de Citas</span>
                        <span className="px-2 py-0.5 text-xs rounded-full bg-slate-950/40">
                            {totalCitas}
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={() => onCambiarModulo('clientes')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2 cursor-pointer ${
                            moduloActivo === 'clientes'
                                ? 'bg-blue-600 text-white shadow'
                                : 'text-blue-200 hover:bg-slate-800/70 hover:text-white'
                        }`}
                    >
                        <span>Gestión de Clientes</span>
                        <span className="px-2 py-0.5 text-xs rounded-full bg-slate-950/40">
                            {totalClientes}
                        </span>
                    </button>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;
