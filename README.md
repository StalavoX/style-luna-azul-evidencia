# Style Luna Azul - Evidencias GA7-220501096-AA3-EV01 y GA7-220501096-AA4-EV03

**Programa:** Análisis y Desarrollo de Software (ADSO) - SENA  
**Evidencias:**
- **GA7-220501096-AA3-EV01:** *Codificación de módulos del software stand-alone, web y móvil.*
- **GA7-220501096-AA4-EV03:** *Componente front-end del proyecto formativo y proyectos de clase (React JS).*  
**Proyecto:** Sistema de Gestión para Salón y Spa "Style Luna Azul"

---

## 📁 Estructura del Proyecto

```text
├── style-luna-azul-java/        # MÓDULO STAND-ALONE (Java Desktop + MySQL)
│   ├── Cliente.java
│   ├── ClienteDAO.java
│   ├── Conexion.java
│   ├── database.sql
│   └── Main.java
│
├── config/                      # BACKEND (Node.js + Express + MongoDB)
│   └── database.js
├── controllers/
│   ├── citaController.js        # CRUD de citas (200, 201, 400, 404, 500)
│   └── clienteController.js     # CRUD de clientes (200, 201, 400, 404, 500)
├── models/
│   ├── Cita.js                  # Esquema Mongoose para Citas
│   └── Cliente.js               # Esquema Mongoose para Clientes
├── routes/
│   ├── citaRoutes.js            # Endpoints /api/citas
│   └── clienteRoutes.js         # Endpoints /api/clientes
│
├── src/                         # FRONT-END REACT JS + TAILWIND CSS (AA4-EV03)
│   ├── components/
│   │   ├── Navbar.jsx           # Navegación entre módulos de Citas y Clientes
│   │   ├── CitaForm.jsx         # Formulario controlado de citas
│   │   ├── CitaList.jsx         # Tabla y acciones de citas
│   │   ├── ClienteForm.jsx      # Formulario controlado de clientes
│   │   └── ClienteList.jsx      # Tabla y acciones de clientes
│   ├── services/
│   │   ├── httpHelper.js        # Manejo centralizado de respuestas y errores
│   │   ├── citaService.js       # Consumo CRUD de /api/citas
│   │   └── clienteService.js    # Consumo CRUD de /api/clientes
│   ├── App.jsx                  # Componente raíz con estados y efectos
│   ├── main.jsx                 # Punto de entrada React
│   └── index.css                # Estilos Tailwind CSS
│
├── index.html                   # HTML raíz para Vite / React
├── vite.config.js               # Configuración Vite + proxy /api
├── app.js                       # Servidor Express (API REST + estáticos dist/)
├── .env.example                 # Plantilla de variables de entorno
├── .gitignore                   # Exclusión de node_modules/, dist/, .env
├── ENLACE_REPOSITORIO.txt       # Enlaces a GitHub
└── package.json                 # Dependencias y scripts
```

---

## 🚀 Puesta en Marcha

### 1. Instalación de dependencias
```bash
npm install
```

### 2. Compilar el Front-End React JS para producción
```bash
npm run build
```
Esto genera la carpeta `dist/`, la cual es servida automáticamente por Express al ejecutar `npm start`.

### 3. Ejecución en modo desarrollo
En una terminal (Backend Express):
```bash
npm run dev:server
```
En otra terminal (Front-End React con Vite en `http://localhost:5173`):
```bash
npm run dev
```

### 4. Ejecución integrada (Backend + Build de React en `http://localhost:3000`)
```bash
npm start
```

---

## 📡 Endpoints del API REST

### Citas (`/api/citas`) y Clientes (`/api/clientes`)
| Método | Endpoint | Descripción | Código Éxito | Códigos Error |
|---|---|---|---|---|
| `GET` | `/api/citas` / `/api/clientes` | Lista todos los registros | 200 OK | 500 |
| `POST` | `/api/citas` / `/api/clientes` | Crea un nuevo registro | 201 Created | 400, 500 |
| `PUT` | `/api/citas/:id` / `/api/clientes/:id` | Actualiza un registro por ID | 200 OK | 400, 404, 500 |
| `DELETE` | `/api/citas/:id` / `/api/clientes/:id` | Elimina un registro por ID | 200 OK | 400, 404, 500 |

---

## Verificación

```powershell
npm run check
npm test
npm run build
```
