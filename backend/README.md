# Ropafy Backend - API REST con Python y FastAPI

Backend completo para la plataforma de venta de ropa en línea **Ropafy**, desarrollado con Python, FastAPI y SQLAlchemy.

## 🚀 Características

- **API REST completa** con operaciones CRUD para todas las entidades
- **Autenticación JWT** con tokens de acceso
- **Base de datos SQLite** (fácilmente migrable a PostgreSQL/MySQL)
- **ORM SQLAlchemy** para manejo de datos
- **Validación con Pydantic** schemas
- **CORS configurado** para integración con frontend
- **Documentación automática** con Swagger UI y ReDoc
- **Control de acceso** basado en roles (admin/cliente)

## 📋 Requisitos Previos

- Python 3.8 o superior
- pip (gestor de paquetes de Python)

## 🔧 Instalación

### 1. Clonar o acceder al directorio del backend

```bash
cd backend
```

### 2. Crear entorno virtual (recomendado)

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Linux/Mac
python3 -m venv venv
source venv/bin/activate
```

### 3. Instalar dependencias

```bash
pip install -r requirements.txt
```

### 4. Configurar variables de entorno

Copia el archivo `.env.example` a `.env` y ajusta según sea necesario:

```bash
cp .env.example .env
```

Variables importantes:
- `SECRET_KEY`: Clave secreta para JWT (cambiar en producción)
- `DATABASE_URL`: URL de conexión a la base de datos
- `ALLOWED_ORIGINS`: Orígenes permitidos para CORS

### 5. Inicializar la base de datos

```bash
python init_db.py
```

Este script:
- Crea todas las tablas necesarias
- Inserta datos de prueba (categorías, productos, clientes, usuarios)
- Configura usuarios de prueba con contraseñas

## 🏃 Ejecución

### Iniciar el servidor de desarrollo

```bash
# Opción 1: Usando uvicorn directamente
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Opción 2: Ejecutando main.py
python main.py
```

El servidor estará disponible en:
- **API**: http://localhost:8000
- **Documentación Swagger**: http://localhost:8000/docs
- **Documentación ReDoc**: http://localhost:8000/redoc

## 📚 Estructura del Proyecto

```
backend/
├── config/                 # Configuración
│   ├── __init__.py
│   ├── settings.py        # Variables de entorno
│   └── database.py        # Configuración de SQLAlchemy
├── models/                 # Modelos de base de datos
│   └── __init__.py        # Categoria, Producto, Cliente, Usuario, Pedido
├── schemas/                # Schemas de Pydantic
│   └── __init__.py        # Validación y serialización
├── routes/                 # Endpoints de la API
│   ├── __init__.py
│   ├── auth.py            # Autenticación (login, registro)
│   ├── categorias.py      # CRUD de categorías
│   ├── productos.py       # CRUD de productos
│   ├── clientes.py        # CRUD de clientes
│   ├── usuarios.py        # CRUD de usuarios
│   └── pedidos.py         # CRUD de pedidos
├── utils/                  # Utilidades
│   ├── __init__.py
│   └── auth.py            # JWT, hashing de contraseñas
├── main.py                 # Punto de entrada de la aplicación
├── init_db.py             # Script de inicialización
├── requirements.txt        # Dependencias
├── .env                    # Variables de entorno
├── .env.example           # Ejemplo de variables
└── README.md              # Este archivo
```

## 🔑 Autenticación

### Registro de usuario

```bash
POST /api/auth/register
Content-Type: application/json

{
  "username": "nuevo_usuario",
  "email": "usuario@email.com",
  "password": "password123",
  "nombre": "Nombre",
  "apellido": "Apellido",
  "rol": "cliente"
}
```

### Login

```bash
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

Respuesta:
```json
{
  "usuario": { ... },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

### Usar el token

Incluye el token en el header de las peticiones protegidas:

```bash
Authorization: Bearer <tu_token_aqui>
```

## 📡 Endpoints Principales

### Autenticación
- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión

### Categorías
- `GET /api/categorias/` - Listar todas
- `GET /api/categorias/{id}` - Obtener por ID
- `POST /api/categorias/` - Crear (requiere admin)
- `PUT /api/categorias/{id}` - Actualizar (requiere admin)
- `DELETE /api/categorias/{id}` - Eliminar (requiere admin)

### Productos
- `GET /api/productos/` - Listar con filtros (categoria_id, search, disponible)
- `GET /api/productos/{id}` - Obtener por ID
- `POST /api/productos/` - Crear (requiere admin)
- `PUT /api/productos/{id}` - Actualizar (requiere admin)
- `DELETE /api/productos/{id}` - Eliminar (requiere admin)

### Clientes
- `GET /api/clientes/` - Listar todos (requiere admin)
- `GET /api/clientes/{id}` - Obtener por ID
- `POST /api/clientes/` - Crear
- `PUT /api/clientes/{id}` - Actualizar
- `DELETE /api/clientes/{id}` - Eliminar (requiere admin)

### Usuarios
- `GET /api/usuarios/` - Listar todos (requiere admin)
- `GET /api/usuarios/me` - Obtener usuario actual
- `GET /api/usuarios/{id}` - Obtener por ID
- `PUT /api/usuarios/{id}` - Actualizar
- `DELETE /api/usuarios/{id}` - Eliminar (requiere admin)

### Pedidos
- `GET /api/pedidos/` - Listar con filtros (cliente_id, estado)
- `GET /api/pedidos/{id}` - Obtener por ID
- `POST /api/pedidos/` - Crear
- `PUT /api/pedidos/{id}` - Actualizar estado (requiere admin)
- `DELETE /api/pedidos/{id}` - Eliminar (requiere admin)

## 👤 Usuarios de Prueba

Después de ejecutar `init_db.py`, estarán disponibles:

| Username | Password | Rol | Descripción |
|----------|----------|-----|-------------|
| admin | admin123 | admin | Administrador del sistema |
| juan | password123 | cliente | Cliente de prueba |
| maria | password123 | cliente | Cliente de prueba |

## 🔒 Seguridad

- Contraseñas hasheadas con bcrypt
- Tokens JWT con expiración configurable
- Validación de datos con Pydantic
- Control de acceso basado en roles
- Protección CORS configurada

## 🚢 Despliegue en Producción

### Cambios necesarios para producción:

1. **Cambiar la SECRET_KEY** en `.env`
2. **Usar una base de datos robusta** (PostgreSQL, MySQL)
   ```
   DATABASE_URL=postgresql://user:password@localhost/ropafy
   ```
3. **Deshabilitar el modo DEBUG**
   ```
   DEBUG=False
   ```
4. **Configurar CORS** con los orígenes exactos
5. **Usar un servidor ASGI** como Gunicorn con Uvicorn workers

Ejemplo de comando para producción:
```bash
gunicorn main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

## 🐛 Solución de Problemas

### Error: "No module named..."
```bash
pip install -r requirements.txt
```

### Error de base de datos
```bash
# Eliminar la base de datos existente
rm ropafy.db
# Reinicializar
python init_db.py
```

### Puerto ya en uso
Cambia el puerto en `.env` o en el comando:
```bash
uvicorn main:app --reload --port 8001
```

## 📞 Soporte

Para problemas o preguntas, revisa la documentación en `/docs` o contacta al equipo de desarrollo.

## 📝 Licencia

Este proyecto es parte del sistema Ropafy y está bajo desarrollo activo.
