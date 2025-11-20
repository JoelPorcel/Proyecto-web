"""
Script de migración para agregar tabla de reseñas
"""
import sqlite3
import os

# Ruta de la base de datos
DB_PATH = os.path.join(os.path.dirname(__file__), 'ropafy.db')

def migrar_resenas():
    """Agregar tabla resenas a la base de datos"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    print("🔄 Iniciando migración de reseñas...")
    
    try:
        # Crear tabla resenas si no existe
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS resenas (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                productoId INTEGER NOT NULL,
                usuarioId INTEGER NOT NULL,
                pedidoId INTEGER,
                calificacion INTEGER NOT NULL CHECK(calificacion >= 1 AND calificacion <= 5),
                comentario TEXT,
                fechaCreacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (productoId) REFERENCES productos(id),
                FOREIGN KEY (usuarioId) REFERENCES usuarios(id),
                FOREIGN KEY (pedidoId) REFERENCES pedidos(id)
            )
        """)
        
        conn.commit()
        print("✅ Tabla 'resenas' creada exitosamente")
        
        # Verificar la tabla
        cursor.execute("SELECT COUNT(*) FROM resenas")
        count = cursor.fetchone()[0]
        print(f"📊 Total de reseñas en la base de datos: {count}")
        
        # Agregar reseñas de ejemplo si no existen
        if count == 0:
            print("🌱 Agregando reseñas de ejemplo...")
            resenas_ejemplo = [
                # Usuario ve_sapitos (id=2) calificando productos
                (1, 2, None, 5, "Excelente producto, muy cómoda y de buena calidad. La talla es perfecta."),
                (2, 2, None, 4, "Bonita camisa, aunque esperaba que fuera un poco más larga."),
                (5, 2, None, 5, "Me encanta este vestido! Perfecto para cualquier ocasión."),
                (8, 2, None, 4, "Zapatos muy cómodos, perfectos para el día a día."),
                (10, 2, None, 5, "El mejor abrigo que he comprado, muy abrigador."),
                (3, 2, None, 3, "Está bien, pero esperaba mejor calidad por el precio."),
                (4, 2, None, 5, "Chaqueta perfecta, me queda como guante!"),
                (15, 2, None, 4, "Buena relación calidad-precio, recomendado."),
            ]
            
            cursor.executemany("""
                INSERT INTO resenas (productoId, usuarioId, pedidoId, calificacion, comentario)
                VALUES (?, ?, ?, ?, ?)
            """, resenas_ejemplo)
            
            conn.commit()
            print(f"✅ Agregadas {len(resenas_ejemplo)} reseñas de ejemplo")
        
    except Exception as e:
        print(f"❌ Error durante la migración: {str(e)}")
        conn.rollback()
    finally:
        conn.close()
    
    print("✅ Migración completada!")

if __name__ == "__main__":
    migrar_resenas()
