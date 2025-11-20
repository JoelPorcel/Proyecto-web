"""
Router para Clientes
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from config import get_db
from models import Cliente
from schemas import ClienteCreate, ClienteUpdate, ClienteResponse
from utils import get_current_user, get_current_admin

router = APIRouter(prefix="/api/clientes", tags=["Clientes"])


@router.get("/", response_model=List[ClienteResponse])
def listar_clientes(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_admin)
):
    """Listar todos los clientes (Solo admin)"""
    clientes = db.query(Cliente).all()
    return clientes


@router.get("/{cliente_id}", response_model=ClienteResponse)
def obtener_cliente(
    cliente_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    """Obtener un cliente por ID"""
    # Solo admin o el propio cliente puede ver sus datos
    if current_user.rol != "admin" and current_user.clienteId != cliente_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tienes permiso para ver estos datos"
        )
    
    cliente = db.query(Cliente).filter(Cliente.id == cliente_id).first()
    if not cliente:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Cliente con id {cliente_id} no encontrado"
        )
    return cliente


@router.post("/", response_model=ClienteResponse, status_code=status.HTTP_201_CREATED)
def crear_cliente(cliente_data: ClienteCreate, db: Session = Depends(get_db)):
    """Crear un nuevo cliente (Registro público)"""
    # Verificar si el email ya existe
    existing = db.query(Cliente).filter(Cliente.email == cliente_data.email).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Ya existe un cliente con el email '{cliente_data.email}'"
        )
    
    cliente = Cliente(**cliente_data.model_dump())
    db.add(cliente)
    db.commit()
    db.refresh(cliente)
    return cliente


@router.put("/{cliente_id}", response_model=ClienteResponse)
def actualizar_cliente(
    cliente_id: int,
    cliente_data: ClienteUpdate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    """Actualizar un cliente"""
    # Solo admin o el propio cliente puede actualizar sus datos
    if current_user.rol != "admin" and current_user.clienteId != cliente_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tienes permiso para modificar estos datos"
        )
    
    cliente = db.query(Cliente).filter(Cliente.id == cliente_id).first()
    if not cliente:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Cliente con id {cliente_id} no encontrado"
        )
    
    # Verificar email único si se está actualizando
    update_data = cliente_data.model_dump(exclude_unset=True)
    if "email" in update_data and update_data["email"] != cliente.email:
        existing = db.query(Cliente).filter(Cliente.email == update_data["email"]).first()
        if existing:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Ya existe un cliente con el email '{update_data['email']}'"
            )
    
    # Actualizar campos
    for field, value in update_data.items():
        setattr(cliente, field, value)
    
    db.commit()
    db.refresh(cliente)
    return cliente


@router.delete("/{cliente_id}", status_code=status.HTTP_204_NO_CONTENT)
def eliminar_cliente(
    cliente_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_admin)
):
    """Eliminar un cliente (Solo admin)"""
    cliente = db.query(Cliente).filter(Cliente.id == cliente_id).first()
    if not cliente:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Cliente con id {cliente_id} no encontrado"
        )
    
    # Verificar si tiene usuarios o pedidos asociados
    if cliente.usuarios or cliente.pedidos:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No se puede eliminar un cliente con usuarios o pedidos asociados"
        )
    
    db.delete(cliente)
    db.commit()
    return None
