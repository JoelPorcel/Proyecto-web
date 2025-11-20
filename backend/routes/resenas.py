"""
Rutas para gestión de reseñas/calificaciones
"""
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from typing import List
from config.database import get_db
from models import Resena, Producto, Usuario
from schemas import ResenaCreate, ResenaUpdate, ResenaResponse
from utils.auth import get_current_user

router = APIRouter(prefix="/resenas", tags=["Reseñas"])


@router.post("", response_model=ResenaResponse)
def crear_resena(
    resena: ResenaCreate,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    """Crear una nueva reseña para un producto"""
    # Verificar que el usuario sea cliente
    if current_user.get("rol") != "cliente":
        raise HTTPException(status_code=403, detail="Solo los clientes pueden crear reseñas")
    
    # Verificar que el producto existe
    producto = db.query(Producto).filter(Producto.id == resena.productoId).first()
    if not producto:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    
    # Verificar que el usuario no haya reseñado ya este producto
    resena_existente = db.query(Resena).filter(
        Resena.productoId == resena.productoId,
        Resena.usuarioId == current_user["id"]
    ).first()
    
    if resena_existente:
        raise HTTPException(status_code=400, detail="Ya has calificado este producto")
    
    # Crear la reseña
    db_resena = Resena(
        productoId=resena.productoId,
        usuarioId=current_user["id"],
        pedidoId=resena.pedidoId,
        calificacion=resena.calificacion,
        comentario=resena.comentario
    )
    
    db.add(db_resena)
    db.commit()
    db.refresh(db_resena)
    
    return db_resena.to_dict()


@router.get("/producto/{producto_id}", response_model=List[ResenaResponse])
def obtener_resenas_producto(producto_id: int, db: Session = Depends(get_db)):
    """Obtener todas las reseñas de un producto específico"""
    producto = db.query(Producto).filter(Producto.id == producto_id).first()
    if not producto:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    
    resenas = db.query(Resena).filter(Resena.productoId == producto_id).order_by(Resena.fechaCreacion.desc()).all()
    return [resena.to_dict() for resena in resenas]


@router.get("/usuario/{usuario_id}", response_model=List[ResenaResponse])
def obtener_resenas_usuario(usuario_id: int, db: Session = Depends(get_db)):
    """Obtener todas las reseñas de un usuario específico"""
    usuario = db.query(Usuario).filter(Usuario.id == usuario_id).first()
    if not usuario:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    
    resenas = db.query(Resena).filter(Resena.usuarioId == usuario_id).order_by(Resena.fechaCreacion.desc()).all()
    return [resena.to_dict() for resena in resenas]


@router.get("/mis-resenas", response_model=List[ResenaResponse])
def obtener_mis_resenas(
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    """Obtener todas las reseñas del usuario actual"""
    resenas = db.query(Resena).filter(Resena.usuarioId == current_user["id"]).order_by(Resena.fechaCreacion.desc()).all()
    return [resena.to_dict() for resena in resenas]


@router.get("", response_model=List[ResenaResponse])
def listar_todas_resenas(db: Session = Depends(get_db)):
    """Listar todas las reseñas (para admin)"""
    resenas = db.query(Resena).order_by(Resena.fechaCreacion.desc()).all()
    return [resena.to_dict() for resena in resenas]


@router.put("/{resena_id}", response_model=ResenaResponse)
def actualizar_resena(
    resena_id: int,
    resena_update: ResenaUpdate,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    """Actualizar una reseña existente"""
    db_resena = db.query(Resena).filter(Resena.id == resena_id).first()
    if not db_resena:
        raise HTTPException(status_code=404, detail="Reseña no encontrada")
    
    # Verificar que el usuario es el dueño de la reseña
    if db_resena.usuarioId != current_user["id"] and current_user.get("rol") != "admin":
        raise HTTPException(status_code=403, detail="No tienes permiso para editar esta reseña")
    
    # Actualizar campos
    update_data = resena_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_resena, key, value)
    
    db.commit()
    db.refresh(db_resena)
    
    return db_resena.to_dict()


@router.delete("/{resena_id}")
def eliminar_resena(
    resena_id: int,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    """Eliminar una reseña (solo admin o dueño)"""
    db_resena = db.query(Resena).filter(Resena.id == resena_id).first()
    if not db_resena:
        raise HTTPException(status_code=404, detail="Reseña no encontrada")
    
    # Verificar permisos
    if db_resena.usuarioId != current_user["id"] and current_user.get("rol") != "admin":
        raise HTTPException(status_code=403, detail="No tienes permiso para eliminar esta reseña")
    
    db.delete(db_resena)
    db.commit()
    
    return {"success": True, "message": "Reseña eliminada correctamente"}


@router.get("/producto/{producto_id}/estadisticas")
def obtener_estadisticas_producto(producto_id: int, db: Session = Depends(get_db)):
    """Obtener estadísticas de calificaciones de un producto"""
    producto = db.query(Producto).filter(Producto.id == producto_id).first()
    if not producto:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    
    resenas = db.query(Resena).filter(Resena.productoId == producto_id).all()
    
    if not resenas:
        return {
            "total": 0,
            "promedio": 0,
            "distribucion": {
                "1": 0,
                "2": 0,
                "3": 0,
                "4": 0,
                "5": 0
            }
        }
    
    total = len(resenas)
    suma_calificaciones = sum(r.calificacion for r in resenas)
    promedio = suma_calificaciones / total
    
    distribucion = {str(i): 0 for i in range(1, 6)}
    for resena in resenas:
        distribucion[str(resena.calificacion)] += 1
    
    return {
        "total": total,
        "promedio": round(promedio, 2),
        "distribucion": distribucion
    }
