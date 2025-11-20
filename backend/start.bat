@echo off
REM Script de inicio rápido para el backend de Ropafy (Windows)

echo ============================================
echo   ROPAFY - Backend Python/FastAPI
echo ============================================
echo.

REM Verificar si Python está instalado
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Error: Python no está instalado
    echo Por favor instala Python 3.8 o superior
    pause
    exit /b 1
)

echo ✅ Python encontrado
echo.

REM Verificar si el entorno virtual existe
if not exist "venv" (
    echo 📦 Creando entorno virtual...
    python -m venv venv
    echo ✅ Entorno virtual creado
) else (
    echo ✅ Entorno virtual ya existe
)

echo.
echo 🔄 Activando entorno virtual...
call venv\Scripts\activate.bat
echo ✅ Entorno virtual activado
echo.

REM Instalar dependencias
echo 📦 Instalando dependencias...
pip install -q -r requirements.txt
echo ✅ Dependencias instaladas
echo.

REM Verificar si la base de datos existe
if not exist "ropafy.db" (
    echo 🗄️  Base de datos no encontrada
    echo 🔄 Inicializando base de datos con datos de prueba...
    python init_db.py
    echo.
)

echo ============================================
echo 🚀 Iniciando servidor...
echo ============================================
echo.
echo 📍 API:              http://localhost:8000
echo 📚 Documentación:    http://localhost:8000/docs
echo 📖 ReDoc:            http://localhost:8000/redoc
echo.
echo ⌨️  Presiona Ctrl+C para detener el servidor
echo.

REM Iniciar servidor
python main.py
