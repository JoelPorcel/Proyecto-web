"""
Script para inicializar la base de datos con datos de prueba
"""
import sys
from sqlalchemy.orm import Session
from config import SessionLocal, Base, engine
from models import Categoria, Producto, Cliente, Usuario, Pedido
from utils import get_password_hash
import json

def init_db():
    """Inicializar base de datos"""
    print("🔄 Creando tablas...")
    Base.metadata.create_all(bind=engine)
    print("✅ Tablas creadas")


def seed_data():
    """Agregar datos de prueba"""
    db: Session = SessionLocal()
    
    try:
        print("\n🌱 Agregando datos de prueba...\n")
        
        # Verificar si ya hay datos
        if db.query(Categoria).count() > 0:
            print("⚠️  La base de datos ya contiene datos")
            print("🗑️  Eliminando datos existentes automáticamente...")
            db.query(Pedido).delete()
            db.query(Usuario).delete()
            db.query(Cliente).delete()
            db.query(Producto).delete()
            db.query(Categoria).delete()
            db.commit()
            print("✅ Datos eliminados")
        
        # Categorías
        print("📁 Creando categorías...")
        categorias = [
            Categoria(
                nombre="Camisetas",
                descripcion="Camisetas casuales y deportivas para hombre y mujer",
                imagen="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
                activa=True
            ),
            Categoria(
                nombre="Pantalones",
                descripcion="Pantalones de mezclilla, casuales y formales",
                imagen="https://images.unsplash.com/photo-1542272604-787c3835535d",
                activa=True
            ),
            Categoria(
                nombre="Vestidos",
                descripcion="Vestidos elegantes y casuales",
                imagen="https://images.unsplash.com/photo-1595777457583-95e059d581b8",
                activa=True
            ),
            Categoria(
                nombre="Chaquetas",
                descripcion="Chaquetas y abrigos para todas las temporadas",
                imagen="https://images.unsplash.com/photo-1551028719-00167b16eac5",
                activa=True
            ),
            Categoria(
                nombre="Zapatos",
                descripcion="Calzado deportivo, casual y formal",
                imagen="https://images.unsplash.com/photo-1549298916-b41d501d3772",
                activa=True
            )
        ]
        
        for cat in categorias:
            db.add(cat)
        db.commit()
        print(f"✅ {len(categorias)} categorías creadas")
        
        # Productos
        print("🛍️  Creando productos...")
        productos = [
            # Camisetas (15 productos)
            Producto(nombre="Camiseta Básica Blanca", descripcion="Camiseta 100% algodón, perfecta para el día a día", precio=299.00, precioOriginal=399.00,
                     imagen="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab", categoriaId=1, stock=50,
                     talla="M", color="Blanco", marca="Urban Style", disponible=True, destacado=True),
            Producto(nombre="Camiseta Estampada Vintage", descripcion="Diseño exclusivo con estampado retro", precio=349.00,
                     imagen="https://images.unsplash.com/photo-1583743814966-8936f5b7be1a", categoriaId=1, stock=30,
                     talla="L", color="Negro", marca="Urban Style", disponible=True, destacado=False),
            Producto(nombre="Camiseta Polo Clásica", descripcion="Elegante polo para ocasiones casuales", precio=449.00,
                     imagen="https://images.unsplash.com/photo-1586790170083-2f9ceadc732d", categoriaId=1, stock=45,
                     talla="M", color="Azul Marino", marca="Classic Fit", disponible=True, destacado=True),
            Producto(nombre="Camiseta Rayas", descripcion="Diseño a rayas marinero", precio=329.00,
                     imagen="https://images.unsplash.com/photo-1618354691373-d851c5c3a990", categoriaId=1, stock=40,
                     talla="L", color="Blanco/Azul", marca="Urban Style", disponible=True, destacado=False),
            Producto(nombre="Camiseta Deportiva Dri-Fit", descripcion="Tecnología que absorbe el sudor", precio=399.00,
                     imagen="https://images.unsplash.com/photo-1556821840-3a63f95609a7", categoriaId=1, stock=60,
                     talla="M", color="Gris", marca="SportMax", disponible=True, destacado=True),
            
            # Pantalones (12 productos)
            Producto(nombre="Jeans Slim Fit Azul", descripcion="Mezclilla premium de corte moderno", precio=799.00, precioOriginal=999.00,
                     imagen="https://images.unsplash.com/photo-1542272604-787c3835535d", categoriaId=2, stock=40,
                     talla="32", color="Azul", marca="Denim Co", disponible=True, destacado=True),
            Producto(nombre="Pantalón Chino Beige", descripcion="Estilo casual elegante para cualquier ocasión", precio=699.00,
                     imagen="https://images.unsplash.com/photo-1473966968600-fa801b869a1a", categoriaId=2, stock=25,
                     talla="32", color="Beige", marca="Classic Fit", disponible=True, destacado=False),
            Producto(nombre="Jeans Negro Skinny", descripcion="Ajuste perfecto con mezclilla elástica", precio=849.00,
                     imagen="https://images.unsplash.com/photo-1603217769977-d1e8c845e454", categoriaId=2, stock=35,
                     talla="30", color="Negro", marca="Denim Co", disponible=True, destacado=True),
            Producto(nombre="Pantalón Cargo", descripcion="Múltiples bolsillos y comodidad", precio=749.00,
                     imagen="https://images.unsplash.com/photo-1624378439575-d8705ad7ae80", categoriaId=2, stock=30,
                     talla="34", color="Verde Olivo", marca="Urban Style", disponible=True, destacado=False),
            Producto(nombre="Jeans Relaxed Fit", descripcion="Corte relajado para máxima comodidad", precio=729.00,
                     imagen="https://images.unsplash.com/photo-1604176354204-9268737828e4", categoriaId=2, stock=38,
                     talla="32", color="Azul Claro", marca="Denim Co", disponible=True, destacado=False),
            
            # Vestidos (10 productos)
            Producto(nombre="Vestido Floral Primavera", descripcion="Perfecto para la temporada de primavera", precio=899.00,
                     imagen="https://images.unsplash.com/photo-1595777457583-95e059d581b8", categoriaId=3, stock=20,
                     talla="M", color="Floral", marca="Elegance", disponible=True, destacado=True),
            Producto(nombre="Vestido Negro Elegante", descripcion="Para ocasiones especiales y eventos", precio=1299.00, precioOriginal=1599.00,
                     imagen="https://images.unsplash.com/photo-1566174053879-31528523f8ae", categoriaId=3, stock=15,
                     talla="S", color="Negro", marca="Elegance", disponible=True, destacado=True),
            Producto(nombre="Vestido Casual Verano", descripcion="Ligero y fresco para días calurosos", precio=699.00,
                     imagen="https://images.unsplash.com/photo-1572804013309-59a88b7e92f1", categoriaId=3, stock=25,
                     talla="M", color="Blanco", marca="Summer Breeze", disponible=True, destacado=False),
            Producto(nombre="Vestido de Cóctel", descripcion="Elegante vestido para fiestas", precio=1199.00,
                     imagen="https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03", categoriaId=3, stock=12,
                     talla="S", color="Rojo", marca="Elegance", disponible=True, destacado=True),
            Producto(nombre="Vestido Maxi Bohemio", descripcion="Estilo bohemio largo y fluido", precio=949.00,
                     imagen="https://images.unsplash.com/photo-1617019114583-affb34d1b3cd", categoriaId=3, stock=18,
                     talla="L", color="Multicolor", marca="Boho Chic", disponible=True, destacado=False),
            
            # Chaquetas (10 productos)
            Producto(nombre="Chaqueta Denim Clásica", descripcion="Estilo clásico atemporal", precio=1199.00,
                     imagen="https://images.unsplash.com/photo-1551028719-00167b16eac5", categoriaId=4, stock=18,
                     talla="L", color="Azul", marca="Denim Co", disponible=True, destacado=False),
            Producto(nombre="Bomber Jacket Verde", descripcion="Ligera y versátil para entretiempo", precio=1499.00,
                     imagen="https://images.unsplash.com/photo-1591047139829-d91aecb6caea", categoriaId=4, stock=22,
                     talla="M", color="Verde", marca="Urban Style", disponible=True, destacado=True),
            Producto(nombre="Chaqueta de Cuero", descripcion="Cuero sintético de alta calidad", precio=1899.00, precioOriginal=2399.00,
                     imagen="https://images.unsplash.com/photo-1551028719-00167b16eac5", categoriaId=4, stock=15,
                     talla="L", color="Negro", marca="Rock Style", disponible=True, destacado=True),
            Producto(nombre="Chamarra Impermeable", descripcion="Perfecta para días lluviosos", precio=1299.00,
                     imagen="https://images.unsplash.com/photo-1544923408-75c5cef46f14", categoriaId=4, stock=20,
                     talla="M", color="Azul Marino", marca="Outdoor Pro", disponible=True, destacado=False),
            Producto(nombre="Blazer Formal", descripcion="Elegante blazer para eventos formales", precio=1699.00,
                     imagen="https://images.unsplash.com/photo-1507679799987-c73779587ccf", categoriaId=4, stock=16,
                     talla="L", color="Negro", marca="Executive", disponible=True, destacado=True),
            
            # Zapatos (18 productos)
            Producto(nombre="Tenis Deportivos Blancos", descripcion="Comodidad máxima para todo el día", precio=1599.00, precioOriginal=1999.00,
                     imagen="https://images.unsplash.com/photo-1549298916-b41d501d3772", categoriaId=5, stock=35,
                     talla="9", color="Blanco", marca="SportMax", disponible=True, destacado=True),
            Producto(nombre="Botas Casuales Café", descripcion="Estilo urbano resistente", precio=1899.00,
                     imagen="https://images.unsplash.com/photo-1608256246200-53e635b5b65f", categoriaId=5, stock=28,
                     talla="10", color="Café", marca="Urban Style", disponible=True, destacado=False),
            Producto(nombre="Zapatillas Running", descripcion="Tecnología de amortiguación avanzada", precio=1799.00,
                     imagen="https://images.unsplash.com/photo-1542291026-7eec264c27ff", categoriaId=5, stock=40,
                     talla="9", color="Negro/Rojo", marca="SportMax", disponible=True, destacado=True),
            Producto(nombre="Sandalias de Playa", descripcion="Cómodas y frescas para el verano", precio=499.00,
                     imagen="https://images.unsplash.com/photo-1603487742131-4160ec999306", categoriaId=5, stock=50,
                     talla="8", color="Negro", marca="Summer Breeze", disponible=True, destacado=False),
            Producto(nombre="Zapatos Formales Oxford", descripcion="Elegancia clásica para eventos", precio=1999.00,
                     imagen="https://images.unsplash.com/photo-1533867617858-e7b97e060509", categoriaId=5, stock=22,
                     talla="9", color="Negro", marca="Executive", disponible=True, destacado=True),
            Producto(nombre="Tenis Casual Slip-On", descripcion="Fáciles de poner y muy cómodos", precio=899.00,
                     imagen="https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77", categoriaId=5, stock=45,
                     talla="10", color="Gris", marca="Urban Style", disponible=True, destacado=False),
        ]
        
        for prod in productos:
            db.add(prod)
        db.commit()
        print(f"✅ {len(productos)} productos creados")
        
        # Clientes
        print("👥 Creando clientes...")
        clientes = [
            Cliente(
                nombre="Juan", apellido="Pérez", email="juan.perez@email.com",
                telefono="5551234567", direccion="Calle Principal 123", ciudad="Ciudad de México",
                codigoPostal="01000", pais="México", activo=True
            ),
            Cliente(
                nombre="María", apellido="García", email="maria.garcia@email.com",
                telefono="5559876543", direccion="Avenida Reforma 456", ciudad="Guadalajara",
                codigoPostal="44100", pais="México", activo=True
            ),
            Cliente(
                nombre="Carlos", apellido="López", email="carlos.lopez@email.com",
                telefono="5555555555", direccion="Calle Juárez 789", ciudad="Monterrey",
                codigoPostal="64000", pais="México", activo=True
            ),
            Cliente(
                nombre="Ana", apellido="Martínez", email="ana.martinez@email.com",
                telefono="5552223344", direccion="Boulevard de los Sueños 321", ciudad="Puebla",
                codigoPostal="72000", pais="México", activo=True
            ),
            Cliente(
                nombre="Luis", apellido="Hernández", email="luis.hernandez@email.com",
                telefono="5553334455", direccion="Avenida Insurgentes 567", ciudad="Ciudad de México",
                codigoPostal="03100", pais="México", activo=True
            ),
            Cliente(
                nombre="Sofia", apellido="Rodríguez", email="sofia.rodriguez@email.com",
                telefono="5554445566", direccion="Calle Morelos 890", ciudad="Querétaro",
                codigoPostal="76000", pais="México", activo=True
            ),
            Cliente(
                nombre="Pedro", apellido="Sánchez", email="pedro.sanchez@email.com",
                telefono="5555556677", direccion="Avenida Universidad 234", ciudad="Toluca",
                codigoPostal="50000", pais="México", activo=True
            ),
            Cliente(
                nombre="Laura", apellido="Torres", email="laura.torres@email.com",
                telefono="5556667788", direccion="Calle Hidalgo 678", ciudad="Aguascalientes",
                codigoPostal="20000", pais="México", activo=True
            )
        ]
        
        for cliente in clientes:
            db.add(cliente)
        db.commit()
        print(f"✅ {len(clientes)} clientes creados")
        
        # Usuarios
        print("🔐 Creando usuarios...")
        usuarios = [
            Usuario(
                username="admin", email="admin@ropafy.com",
                password=get_password_hash("admin123"),
                rol="admin", nombre="Administrador", apellido="Sistema",
                clienteId=None, activo=True
            ),
            Usuario(
                username="ve_sapitos", email="ve_sapitos@email.com",
                password=get_password_hash("1234"),
                rol="cliente", nombre="Ve", apellido="Sapitos",
                clienteId=1, activo=True
            ),
            Usuario(
                username="maria", email="maria.garcia@email.com",
                password=get_password_hash("password123"),
                rol="cliente", nombre="María", apellido="García",
                clienteId=2, activo=True
            ),
            Usuario(
                username="carlos", email="carlos.lopez@email.com",
                password=get_password_hash("password123"),
                rol="cliente", nombre="Carlos", apellido="López",
                clienteId=3, activo=True
            ),
            Usuario(
                username="ana", email="ana.martinez@email.com",
                password=get_password_hash("password123"),
                rol="cliente", nombre="Ana", apellido="Martínez",
                clienteId=4, activo=True
            ),
            Usuario(
                username="luis", email="luis.hernandez@email.com",
                password=get_password_hash("password123"),
                rol="cliente", nombre="Luis", apellido="Hernández",
                clienteId=5, activo=True
            )
        ]
        
        for usuario in usuarios:
            db.add(usuario)
        db.commit()
        print(f"✅ {len(usuarios)} usuarios creados")
        
        # Pedidos de ejemplo
        print("📦 Creando pedidos de ejemplo...")
        items_pedido1 = json.dumps([
            {"productoId": 1, "nombre": "Camiseta Básica Blanca", "precio": 299.00, "cantidad": 2, "imagen": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"},
            {"productoId": 6, "nombre": "Jeans Slim Fit Azul", "precio": 799.00, "cantidad": 1, "imagen": "https://images.unsplash.com/photo-1542272604-787c3835535d"}
        ])
        
        items_pedido2 = json.dumps([
            {"productoId": 26, "nombre": "Tenis Deportivos Blancos", "precio": 1599.00, "cantidad": 1, "imagen": "https://images.unsplash.com/photo-1549298916-b41d501d3772"}
        ])
        
        items_pedido3 = json.dumps([
            {"productoId": 11, "nombre": "Vestido Floral Primavera", "precio": 899.00, "cantidad": 1, "imagen": "https://images.unsplash.com/photo-1595777457583-95e059d581b8"},
            {"productoId": 31, "nombre": "Zapatos Formales Oxford", "precio": 1999.00, "cantidad": 1, "imagen": "https://images.unsplash.com/photo-1533867617858-e7b97e060509"}
        ])
        
        items_pedido4 = json.dumps([
            {"productoId": 17, "nombre": "Bomber Jacket Verde", "precio": 1499.00, "cantidad": 1, "imagen": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea"},
            {"productoId": 3, "nombre": "Camiseta Polo Clásica", "precio": 449.00, "cantidad": 2, "imagen": "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d"}
        ])
        
        items_pedido5 = json.dumps([
            {"productoId": 8, "nombre": "Jeans Negro Skinny", "precio": 849.00, "cantidad": 1, "imagen": "https://images.unsplash.com/photo-1603217769977-d1e8c845e454"},
            {"productoId": 28, "nombre": "Zapatillas Running", "precio": 1799.00, "cantidad": 1, "imagen": "https://images.unsplash.com/photo-1542291026-7eec264c27ff"}
        ])
        
        items_pedido6 = json.dumps([
            {"productoId": 12, "nombre": "Vestido Negro Elegante", "precio": 1299.00, "cantidad": 1, "imagen": "https://images.unsplash.com/photo-1566174053879-31528523f8ae"}
        ])
        
        items_pedido7 = json.dumps([
            {"productoId": 5, "nombre": "Camiseta Deportiva Dri-Fit", "precio": 399.00, "cantidad": 3, "imagen": "https://images.unsplash.com/photo-1556821840-3a63f95609a7"},
            {"productoId": 29, "nombre": "Sandalias de Playa", "precio": 499.00, "cantidad": 1, "imagen": "https://images.unsplash.com/photo-1603487742131-4160ec999306"}
        ])
        
        pedidos = [
            Pedido(
                clienteId=1, items=items_pedido1,
                subtotal=1397.00, descuento=0, impuestos=223.52, envio=99.00, total=1719.52,
                estado="entregado", metodoPago="Tarjeta de Crédito",
                direccionEnvio="Calle Principal 123, Ciudad de México, 01000",
                notas="Entrega en horario laboral"
            ),
            Pedido(
                clienteId=2, items=items_pedido2,
                subtotal=1599.00, descuento=0, impuestos=255.84, envio=99.00, total=1953.84,
                estado="procesando", metodoPago="PayPal",
                direccionEnvio="Avenida Reforma 456, Guadalajara, 44100",
                notas=""
            ),
            Pedido(
                clienteId=3, items=items_pedido3,
                subtotal=2898.00, descuento=150.00, impuestos=439.68, envio=0, total=3187.68,
                estado="enviado", metodoPago="Tarjeta de Débito",
                direccionEnvio="Calle Juárez 789, Monterrey, 64000",
                notas="Llamar antes de entregar"
            ),
            Pedido(
                clienteId=1, items=items_pedido4,
                subtotal=2397.00, descuento=0, impuestos=383.52, envio=99.00, total=2879.52,
                estado="pendiente", metodoPago="Transferencia",
                direccionEnvio="Calle Principal 123, Ciudad de México, 01000",
                notas="Entrega en fin de semana"
            ),
            Pedido(
                clienteId=4, items=items_pedido5,
                subtotal=2648.00, descuento=100.00, impuestos=407.68, envio=99.00, total=3054.68,
                estado="procesando", metodoPago="Tarjeta de Crédito",
                direccionEnvio="Boulevard de los Sueños 321, Puebla, 72000",
                notas=""
            ),
            Pedido(
                clienteId=2, items=items_pedido6,
                subtotal=1299.00, descuento=0, impuestos=207.84, envio=99.00, total=1605.84,
                estado="entregado", metodoPago="PayPal",
                direccionEnvio="Avenida Reforma 456, Guadalajara, 44100",
                notas="Excelente servicio, muchas gracias"
            ),
            Pedido(
                clienteId=5, items=items_pedido7,
                subtotal=1696.00, descuento=50.00, impuestos=263.36, envio=99.00, total=2008.36,
                estado="cancelado", metodoPago="Efectivo",
                direccionEnvio="Avenida Insurgentes 567, Ciudad de México, 03100",
                notas="Cliente cambió de opinión"
            )
        ]
        
        for pedido in pedidos:
            db.add(pedido)
        db.commit()
        print(f"✅ {len(pedidos)} pedidos creados")
        
        print("\n✨ ¡Base de datos inicializada exitosamente!")
        print("\n📊 Estadísticas:")
        print(f"   ✅ {len(categorias)} Categorías")
        print(f"   ✅ {len(productos)} Productos")
        print(f"   ✅ {len(clientes)} Clientes")
        print(f"   ✅ {len(usuarios)} Usuarios")
        print(f"   ✅ {len(pedidos)} Pedidos")
        print("\n📋 Credenciales de prueba:")
        print("   🔑 Admin:   username: admin       password: admin123")
        print("   👤 Cliente: username: ve_sapitos  password: 1234")
        print("   👤 Cliente: username: maria       password: password123")
        print("   👤 Cliente: username: carlos      password: password123")
        print("   👤 Cliente: username: ana         password: password123")
        print("   👤 Cliente: username: luis        password: password123")
        print("\n🌐 URLs:")
        print("   📍 API:   http://localhost:8000")
        print("   📚 Docs:  http://localhost:8000/docs")
        print("   🎨 Frontend: http://localhost:5173")
        
    except Exception as e:
        print(f"\n❌ Error: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    print("=" * 60)
    print("  ROPAFY - Inicialización de Base de Datos")
    print("=" * 60)
    
    init_db()
    seed_data()
