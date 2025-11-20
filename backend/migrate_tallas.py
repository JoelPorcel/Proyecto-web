"""
Script para migrar la base de datos de talla/color a tallas/colores
"""
import json
from sqlalchemy import text
from config import SessionLocal, engine

def migrate_database():
    """Migrar columnas de talla/color a tallas/colores"""
    db = SessionLocal()
    
    try:
        print("🔄 Iniciando migración de base de datos...")
        
        # 1. Agregar nuevas columnas
        print("📝 Agregando columnas tallas y colores...")
        with engine.connect() as conn:
            try:
                conn.execute(text("ALTER TABLE productos ADD COLUMN tallas TEXT"))
                conn.execute(text("ALTER TABLE productos ADD COLUMN colores TEXT"))
                conn.commit()
                print("✅ Columnas agregadas")
            except Exception as e:
                if "duplicate column name" in str(e).lower():
                    print("⚠️  Columnas ya existen")
                else:
                    raise
        
        # 2. Migrar datos existentes
        print("🔄 Migrando datos de talla → tallas y color → colores...")
        with engine.connect() as conn:
            # Obtener productos con talla o color antiguos
            result = conn.execute(text("SELECT id, talla, color FROM productos WHERE talla IS NOT NULL OR color IS NOT NULL"))
            productos = result.fetchall()
            
            for producto in productos:
                id_prod, talla_old, color_old = producto
                
                # Convertir talla única a array
                tallas_json = json.dumps([talla_old]) if talla_old else json.dumps([])
                
                # Convertir color único a array  
                colores_json = json.dumps([color_old]) if color_old else json.dumps([])
                
                # Actualizar producto
                conn.execute(
                    text("UPDATE productos SET tallas = :tallas, colores = :colores WHERE id = :id"),
                    {"tallas": tallas_json, "colores": colores_json, "id": id_prod}
                )
            
            conn.commit()
            print(f"✅ Migrados {len(productos)} productos")
        
        # 3. Eliminar columnas antiguas (opcional, comentado por seguridad)
        # print("🗑️  Eliminando columnas antiguas talla y color...")
        # with engine.connect() as conn:
        #     conn.execute(text("ALTER TABLE productos DROP COLUMN talla"))
        #     conn.execute(text("ALTER TABLE productos DROP COLUMN color"))
        #     conn.commit()
        #     print("✅ Columnas antiguas eliminadas")
        
        print("\n✅ Migración completada exitosamente!")
        
    except Exception as e:
        print(f"❌ Error durante la migración: {e}")
        db.rollback()
    finally:
        db.close()


def add_sample_data():
    """Agregar datos de ejemplo con múltiples tallas"""
    db = SessionLocal()
    
    try:
        print("\n🌱 Agregando datos de ejemplo...")
        
        with engine.connect() as conn:
            # Actualizar algunos productos con múltiples tallas y colores
            updates = [
                {
                    "id": 1,
                    "tallas": json.dumps(["S", "M", "L", "XL"]),
                    "colores": json.dumps(["Negro", "Blanco", "Gris"])
                },
                {
                    "id": 2,
                    "tallas": json.dumps(["28", "30", "32", "34", "36"]),
                    "colores": json.dumps(["Azul", "Negro"])
                },
                {
                    "id": 3,
                    "tallas": json.dumps(["S", "M", "L"]),
                    "colores": json.dumps(["Rojo", "Rosa", "Blanco"])
                },
            ]
            
            for update in updates:
                conn.execute(
                    text("UPDATE productos SET tallas = :tallas, colores = :colores WHERE id = :id"),
                    update
                )
            
            conn.commit()
            print(f"✅ Actualizados {len(updates)} productos con datos de ejemplo")
        
    except Exception as e:
        print(f"❌ Error al agregar datos de ejemplo: {e}")
    finally:
        db.close()


if __name__ == "__main__":
    print("=" * 60)
    print("  ROPAFY - Migración de Tallas y Colores")
    print("=" * 60)
    
    migrate_database()
    add_sample_data()
    
    print("\n" + "=" * 60)
    print("  Migración finalizada")
    print("=" * 60)
