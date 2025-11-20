#!/bin/bash
# Script de inicio rápido para el backend de Ropafy

echo "============================================"
echo "  ROPAFY - Backend Python/FastAPI"
echo "============================================"
echo ""

# Verificar si Python está instalado
if ! command -v python3 &> /dev/null; then
    echo "❌ Error: Python 3 no está instalado"
    echo "Por favor instala Python 3.8 o superior"
    exit 1
fi

echo "✅ Python $(python3 --version) encontrado"
echo ""

# Verificar si el entorno virtual existe
if [ ! -d "venv" ]; then
    echo "📦 Creando entorno virtual..."
    python3 -m venv venv
    echo "✅ Entorno virtual creado"
else
    echo "✅ Entorno virtual ya existe"
fi

echo ""
echo "🔄 Activando entorno virtual..."

# Activar entorno virtual
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "win32" ]]; then
    source venv/Scripts/activate
else
    source venv/bin/activate
fi

echo "✅ Entorno virtual activado"
echo ""

# Instalar dependencias
echo "📦 Instalando dependencias..."
pip install -q -r requirements.txt
echo "✅ Dependencias instaladas"
echo ""

# Verificar si la base de datos existe
if [ ! -f "ropafy.db" ]; then
    echo "🗄️  Base de datos no encontrada"
    echo "🔄 Inicializando base de datos con datos de prueba..."
    python init_db.py
    echo ""
fi

echo "============================================"
echo "🚀 Iniciando servidor..."
echo "============================================"
echo ""
echo "📍 API:              http://localhost:8000"
echo "📚 Documentación:    http://localhost:8000/docs"
echo "📖 ReDoc:            http://localhost:8000/redoc"
echo ""
echo "⌨️  Presiona Ctrl+C para detener el servidor"
echo ""

# Iniciar servidor
python main.py
