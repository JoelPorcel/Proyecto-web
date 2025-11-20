"""
Schemas de Pydantic para validación y serialización
"""
from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime


# ============ CATEGORIA SCHEMAS ============
class CategoriaBase(BaseModel):
    nombre: str = Field(..., min_length=1, max_length=100)
    descripcion: Optional[str] = None
    imagen: Optional[str] = None
    activa: bool = True


class CategoriaCreate(CategoriaBase):
    pass


class CategoriaUpdate(BaseModel):
    nombre: Optional[str] = Field(None, min_length=1, max_length=100)
    descripcion: Optional[str] = None
    imagen: Optional[str] = None
    activa: Optional[bool] = None


class CategoriaResponse(CategoriaBase):
    id: int
    
    class Config:
        from_attributes = True


# ============ PRODUCTO SCHEMAS ============
class ProductoBase(BaseModel):
    nombre: str = Field(..., min_length=1, max_length=200)
    descripcion: Optional[str] = None
    precio: float = Field(..., gt=0)
    precioOriginal: Optional[float] = Field(None, gt=0)
    imagen: Optional[str] = None
    categoriaId: int
    stock: int = Field(default=0, ge=0)
    tallas: Optional[List[str]] = []  # Array de tallas: ["S", "M", "L", "XL"]
    colores: Optional[List[str]] = []  # Array de colores: ["Rojo", "Azul"]
    marca: Optional[str] = None
    disponible: bool = True
    destacado: bool = False


class ProductoCreate(ProductoBase):
    pass


class ProductoUpdate(BaseModel):
    nombre: Optional[str] = Field(None, min_length=1, max_length=200)
    descripcion: Optional[str] = None
    precio: Optional[float] = Field(None, gt=0)
    precioOriginal: Optional[float] = Field(None, gt=0)
    imagen: Optional[str] = None
    categoriaId: Optional[int] = None
    stock: Optional[int] = Field(None, ge=0)
    tallas: Optional[List[str]] = None
    colores: Optional[List[str]] = None
    marca: Optional[str] = None
    disponible: Optional[bool] = None
    destacado: Optional[bool] = None


class ProductoResponse(ProductoBase):
    id: int
    categoriaNombre: Optional[str] = None
    
    class Config:
        from_attributes = True


# ============ CLIENTE SCHEMAS ============
class ClienteBase(BaseModel):
    nombre: str = Field(..., min_length=1, max_length=100)
    apellido: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    telefono: Optional[str] = None
    direccion: Optional[str] = None
    ciudad: Optional[str] = None
    codigoPostal: Optional[str] = None
    pais: Optional[str] = None
    activo: bool = True


class ClienteCreate(ClienteBase):
    pass


class ClienteUpdate(BaseModel):
    nombre: Optional[str] = Field(None, min_length=1, max_length=100)
    apellido: Optional[str] = Field(None, min_length=1, max_length=100)
    email: Optional[EmailStr] = None
    telefono: Optional[str] = None
    direccion: Optional[str] = None
    ciudad: Optional[str] = None
    codigoPostal: Optional[str] = None
    pais: Optional[str] = None
    activo: Optional[bool] = None


class ClienteResponse(ClienteBase):
    id: int
    fechaRegistro: datetime
    
    class Config:
        from_attributes = True


# ============ USUARIO SCHEMAS ============
class UsuarioBase(BaseModel):
    username: str = Field(..., min_length=3, max_length=100)
    email: EmailStr
    nombre: str = Field(..., min_length=1, max_length=100)
    apellido: str = Field(..., min_length=1, max_length=100)
    rol: str = Field(default="cliente", pattern="^(cliente|admin)$")
    clienteId: Optional[int] = None
    activo: bool = True


class UsuarioCreate(UsuarioBase):
    password: str = Field(..., min_length=6)


class UsuarioUpdate(BaseModel):
    username: Optional[str] = Field(None, min_length=3, max_length=100)
    email: Optional[EmailStr] = None
    nombre: Optional[str] = Field(None, min_length=1, max_length=100)
    apellido: Optional[str] = Field(None, min_length=1, max_length=100)
    rol: Optional[str] = Field(None, pattern="^(cliente|admin)$")
    clienteId: Optional[int] = None
    activo: Optional[bool] = None
    password: Optional[str] = Field(None, min_length=6)


class UsuarioResponse(UsuarioBase):
    id: int
    fechaCreacion: datetime
    
    class Config:
        from_attributes = True


class RegisterRequest(BaseModel):
    username: str = Field(..., min_length=3, max_length=100)
    email: EmailStr
    password: str = Field(..., min_length=4)
    nombre: str = Field(..., min_length=1, max_length=100)
    apellido: str = Field(..., min_length=1, max_length=100)


class LoginRequest(BaseModel):
    username: str
    password: str


class LoginResponse(BaseModel):
    usuario: UsuarioResponse
    token: str
    token_type: str = "bearer"


# ============ PEDIDO SCHEMAS ============
class PedidoItemBase(BaseModel):
    productoId: int
    nombre: str
    precio: float
    cantidad: int
    imagen: Optional[str] = None


class PedidoBase(BaseModel):
    clienteId: int
    items: str  # JSON string de los items
    subtotal: float = Field(..., ge=0)
    descuento: float = Field(default=0, ge=0)
    impuestos: float = Field(default=0, ge=0)
    envio: float = Field(default=0, ge=0)
    total: float = Field(..., ge=0)
    estado: str = Field(default="pendiente")
    metodoPago: str
    direccionEnvio: str
    notas: Optional[str] = None


class PedidoCreate(PedidoBase):
    pass


class PedidoUpdate(BaseModel):
    estado: Optional[str] = None
    notas: Optional[str] = None


class PedidoResponse(PedidoBase):
    id: int
    clienteNombre: Optional[str] = None
    fechaCreacion: datetime
    fechaActualizacion: datetime
    
    class Config:
        from_attributes = True


# ============ RESENA SCHEMAS ============
class ResenaBase(BaseModel):
    productoId: int
    calificacion: int = Field(..., ge=1, le=5)  # 1-5 estrellas
    comentario: Optional[str] = Field(None, max_length=1000)
    pedidoId: Optional[int] = None


class ResenaCreate(ResenaBase):
    pass


class ResenaUpdate(BaseModel):
    calificacion: Optional[int] = Field(None, ge=1, le=5)
    comentario: Optional[str] = Field(None, max_length=1000)


class ResenaResponse(ResenaBase):
    id: int
    usuarioId: int
    productoNombre: Optional[str] = None
    productoImagen: Optional[str] = None
    usuarioNombre: Optional[str] = None
    usuarioUsername: Optional[str] = None
    fechaCreacion: datetime
    
    class Config:
        from_attributes = True


# ============ RESPONSE GENÉRICO ============
class ResponseModel(BaseModel):
    success: bool
    data: Optional[dict] = None
    error: Optional[str] = None
