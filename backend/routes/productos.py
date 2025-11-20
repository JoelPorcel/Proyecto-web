"""
Router para Productos
"""
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from config import get_db
from models import Producto, Categoria
from schemas import ProductoCreate, ProductoUpdate, ProductoResponse
from utils import get_current_admin

router = APIRouter(prefix="/api/productos", tags=["Productos"])


@router.get("/", response_model=List[ProductoResponse])
def listar_productos(
    categoria_id: Optional[int] = Query(None, description="Filtrar por categoría"),
    search: Optional[str] = Query(None, description="Buscar por nombre, marca o descripción"),
    disponible: Optional[bool] = Query(None, description="Filtrar por disponibilidad"),
    db: Session = Depends(get_db)
):
    """Listar productos con filtros opcionales"""
    query = db.query(Producto)
    
    # Filtrar por categoría
    if categoria_id is not None:
        query = query.filter(Producto.categoriaId == categoria_id)
    
    # Filtrar por disponibilidad
    if disponible is not None:
        query = query.filter(Producto.disponible == disponible)
    
    # Buscar por texto
    if search:
        search_term = f"%{search}%"
        query = query.filter(
            (Producto.nombre.ilike(search_term)) |
            (Producto.descripcion.ilike(search_term)) |
            (Producto.marca.ilike(search_term))
        )
    
    productos = query.all()
    return [producto.to_dict() for producto in productos]


@router.get("/{producto_id}", response_model=ProductoResponse)
def obtener_producto(producto_id: int, db: Session = Depends(get_db)):
    """Obtener un producto por ID"""
    producto = db.query(Producto).filter(Producto.id == producto_id).first()
    if not producto:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Producto con id {producto_id} no encontrado"
        )
    return producto.to_dict()


@router.post("/", response_model=ProductoResponse, status_code=status.HTTP_201_CREATED)
def crear_producto(
    producto_data: ProductoCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_admin)
):
    """Crear un nuevo producto (Solo admin)"""
    import json
    
    # Verificar que la categoría existe
    categoria = db.query(Categoria).filter(Categoria.id == producto_data.categoriaId).first()
    if not categoria:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Categoría con id {producto_data.categoriaId} no encontrada"
        )
    
    # Convertir datos de Pydantic a dict
    data = producto_data.model_dump()
    
    # Convertir arrays a JSON strings para almacenar en la BD
    if data.get('tallas'):
        data['tallas'] = json.dumps(data['tallas'])
    if data.get('colores'):
        data['colores'] = json.dumps(data['colores'])
    
    producto = Producto(**data)
    db.add(producto)
    db.commit()
    db.refresh(producto)
    return producto.to_dict()


@router.put("/{producto_id}", response_model=ProductoResponse)
def actualizar_producto(
    producto_id: int,
    producto_data: ProductoUpdate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_admin)
):
    """Actualizar un producto (Solo admin)"""
    import json
    
    producto = db.query(Producto).filter(Producto.id == producto_id).first()
    if not producto:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Producto con id {producto_id} no encontrado"
        )
    
    # Si se actualiza la categoría, verificar que existe
    update_data = producto_data.model_dump(exclude_unset=True)
    if "categoriaId" in update_data:
        categoria = db.query(Categoria).filter(Categoria.id == update_data["categoriaId"]).first()
        if not categoria:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Categoría con id {update_data['categoriaId']} no encontrada"
            )
    
    # Convertir arrays a JSON strings para almacenar en la BD
    if 'tallas' in update_data and update_data['tallas'] is not None:
        update_data['tallas'] = json.dumps(update_data['tallas'])
    if 'colores' in update_data and update_data['colores'] is not None:
        update_data['colores'] = json.dumps(update_data['colores'])
    
    # Actualizar campos
    for field, value in update_data.items():
        setattr(producto, field, value)
    
    db.commit()
    db.refresh(producto)
    return producto.to_dict()


@router.delete("/{producto_id}", status_code=status.HTTP_204_NO_CONTENT)
def eliminar_producto(
    producto_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_admin)
):
    """Eliminar un producto (Solo admin)"""
    producto = db.query(Producto).filter(Producto.id == producto_id).first()
    if not producto:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Producto con id {producto_id} no encontrado"
        )
    
    db.delete(producto)
    db.commit()
    return None
