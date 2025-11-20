"""
Router para Autenticación
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from config import get_db
from models import Usuario, Cliente
from schemas import UsuarioCreate, UsuarioResponse, LoginRequest, LoginResponse, RegisterRequest
from utils import authenticate_user, create_access_token, get_password_hash

router = APIRouter(prefix="/api/auth", tags=["Autenticación"])


@router.post("/register", response_model=UsuarioResponse, status_code=status.HTTP_201_CREATED)
def registrar_usuario(usuario_data: RegisterRequest, db: Session = Depends(get_db)):
    """Registrar un nuevo usuario (siempre como cliente)"""
    # Verificar si el username ya existe
    existing_user = db.query(Usuario).filter(Usuario.username == usuario_data.username).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Ya existe un usuario con el username '{usuario_data.username}'"
        )
    
    # Verificar si el email ya existe
    existing_email = db.query(Usuario).filter(Usuario.email == usuario_data.email).first()
    if existing_email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Ya existe un usuario con el email '{usuario_data.email}'"
        )
    
    # Crear el cliente automáticamente
    cliente = Cliente(
        nombre=usuario_data.nombre,
        apellido=usuario_data.apellido,
        email=usuario_data.email,
        activo=True
    )
    db.add(cliente)
    db.flush()  # Para obtener el ID del cliente
    
    # Crear usuario con contraseña hasheada (siempre rol cliente)
    usuario = Usuario(
        username=usuario_data.username,
        email=usuario_data.email,
        password=get_password_hash(usuario_data.password),
        nombre=usuario_data.nombre,
        apellido=usuario_data.apellido,
        rol="cliente",
        clienteId=cliente.id,
        activo=True
    )
    db.add(usuario)
    db.commit()
    db.refresh(usuario)
    
    return usuario


@router.post("/login", response_model=LoginResponse)
def login(login_data: LoginRequest, db: Session = Depends(get_db)):
    """Iniciar sesión y obtener token"""
    user = authenticate_user(db, login_data.username, login_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Usuario o contraseña incorrectos",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Crear token
    access_token = create_access_token(data={"sub": user.username})
    
    return LoginResponse(
        usuario=user,
        token=access_token,
        token_type="bearer"
    )
