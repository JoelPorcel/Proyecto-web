"""
Router para Pedidos
"""
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from config import get_db
from models import Pedido, Cliente
from schemas import PedidoCreate, PedidoUpdate, PedidoResponse
from utils import get_current_user, get_current_admin

router = APIRouter(prefix="/api/pedidos", tags=["Pedidos"])


@router.get("/", response_model=List[PedidoResponse])
def listar_pedidos(
    cliente_id: Optional[int] = Query(None, description="Filtrar por cliente"),
    estado: Optional[str] = Query(None, description="Filtrar por estado"),
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    """Listar pedidos con filtros opcionales"""
    query = db.query(Pedido)
    
    # Si es cliente, solo puede ver sus propios pedidos
    if current_user.rol == "cliente":
        if not current_user.clienteId:
            return []
        query = query.filter(Pedido.clienteId == current_user.clienteId)
    # Si es admin, puede filtrar por cliente
    elif cliente_id is not None:
        query = query.filter(Pedido.clienteId == cliente_id)
    
    # Filtrar por estado
    if estado:
        query = query.filter(Pedido.estado == estado)
    
    pedidos = query.order_by(Pedido.fechaCreacion.desc()).all()
    return [pedido.to_dict() for pedido in pedidos]


@router.get("/{pedido_id}", response_model=PedidoResponse)
def obtener_pedido(
    pedido_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    """Obtener un pedido por ID"""
    pedido = db.query(Pedido).filter(Pedido.id == pedido_id).first()
    if not pedido:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Pedido con id {pedido_id} no encontrado"
        )
    
    # Solo admin o el cliente dueño puede ver el pedido
    if current_user.rol != "admin" and current_user.clienteId != pedido.clienteId:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tienes permiso para ver este pedido"
        )
    
    return pedido.to_dict()


@router.post("/", response_model=PedidoResponse, status_code=status.HTTP_201_CREATED)
def crear_pedido(
    pedido_data: PedidoCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    """Crear un nuevo pedido"""
    # Verificar que el cliente existe
    cliente = db.query(Cliente).filter(Cliente.id == pedido_data.clienteId).first()
    if not cliente:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Cliente con id {pedido_data.clienteId} no encontrado"
        )
    
    # Si es cliente, solo puede crear pedidos para sí mismo
    if current_user.rol == "cliente" and current_user.clienteId != pedido_data.clienteId:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Solo puedes crear pedidos para ti mismo"
        )
    
    pedido = Pedido(**pedido_data.model_dump())
    db.add(pedido)
    db.commit()
    db.refresh(pedido)
    return pedido.to_dict()


@router.put("/{pedido_id}", response_model=PedidoResponse)
def actualizar_pedido(
    pedido_id: int,
    pedido_data: PedidoUpdate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_admin)
):
    """Actualizar un pedido (Solo admin)"""
    pedido = db.query(Pedido).filter(Pedido.id == pedido_id).first()
    if not pedido:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Pedido con id {pedido_id} no encontrado"
        )
    
    # Actualizar campos
    update_data = pedido_data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(pedido, field, value)
    
    db.commit()
    db.refresh(pedido)
    return pedido.to_dict()


@router.delete("/{pedido_id}", status_code=status.HTTP_204_NO_CONTENT)
def eliminar_pedido(
    pedido_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_admin)
):
    """Eliminar un pedido (Solo admin)"""
    pedido = db.query(Pedido).filter(Pedido.id == pedido_id).first()
    if not pedido:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Pedido con id {pedido_id} no encontrado"
        )
    
    db.delete(pedido)
    db.commit()
    return None
