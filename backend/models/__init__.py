"""
Modelos de base de datos con SQLAlchemy
"""
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from config.database import Base

class Categoria(Base):
    """Modelo de Categoría"""
    __tablename__ = "categorias"
    
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(100), nullable=False, unique=True)
    descripcion = Column(Text, nullable=True)
    imagen = Column(String(500), nullable=True)
    activa = Column(Boolean, default=True)
    
    # Relación
    productos = relationship("Producto", back_populates="categoria")
    
    def to_dict(self):
        return {
            "id": self.id,
            "nombre": self.nombre,
            "descripcion": self.descripcion,
            "imagen": self.imagen,
            "activa": self.activa
        }


class Producto(Base):
    """Modelo de Producto"""
    __tablename__ = "productos"
    
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(200), nullable=False)
    descripcion = Column(Text, nullable=True)
    precio = Column(Float, nullable=False)
    precioOriginal = Column(Float, nullable=True)
    imagen = Column(String(500), nullable=True)
    categoriaId = Column(Integer, ForeignKey("categorias.id"), nullable=False)
    stock = Column(Integer, default=0)
    tallas = Column(Text, nullable=True)  # JSON array: ["S", "M", "L", "XL"]
    colores = Column(Text, nullable=True)  # JSON array: ["Rojo", "Azul", "Negro"]
    marca = Column(String(100), nullable=True)
    disponible = Column(Boolean, default=True)
    destacado = Column(Boolean, default=False)
    
    # Relación
    categoria = relationship("Categoria", back_populates="productos")
    
    def to_dict(self):
        import json
        return {
            "id": self.id,
            "nombre": self.nombre,
            "descripcion": self.descripcion,
            "precio": self.precio,
            "precioOriginal": self.precioOriginal,
            "imagen": self.imagen,
            "categoriaId": self.categoriaId,
            "categoriaNombre": self.categoria.nombre if self.categoria else None,
            "stock": self.stock,
            "tallas": json.loads(self.tallas) if self.tallas else [],
            "colores": json.loads(self.colores) if self.colores else [],
            "marca": self.marca,
            "disponible": self.disponible,
            "destacado": self.destacado
        }


class Cliente(Base):
    """Modelo de Cliente"""
    __tablename__ = "clientes"
    
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(100), nullable=False)
    apellido = Column(String(100), nullable=False)
    email = Column(String(200), nullable=False, unique=True)
    telefono = Column(String(20), nullable=True)
    direccion = Column(String(300), nullable=True)
    ciudad = Column(String(100), nullable=True)
    codigoPostal = Column(String(20), nullable=True)
    pais = Column(String(100), nullable=True)
    fechaRegistro = Column(DateTime, default=datetime.utcnow)
    activo = Column(Boolean, default=True)
    
    # Relaciones
    usuarios = relationship("Usuario", back_populates="cliente")
    pedidos = relationship("Pedido", back_populates="cliente")
    
    def to_dict(self):
        return {
            "id": self.id,
            "nombre": self.nombre,
            "apellido": self.apellido,
            "email": self.email,
            "telefono": self.telefono,
            "direccion": self.direccion,
            "ciudad": self.ciudad,
            "codigoPostal": self.codigoPostal,
            "pais": self.pais,
            "fechaRegistro": self.fechaRegistro.isoformat() if self.fechaRegistro else None,
            "activo": self.activo
        }


class Usuario(Base):
    """Modelo de Usuario"""
    __tablename__ = "usuarios"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(100), nullable=False, unique=True)
    email = Column(String(200), nullable=False, unique=True)
    password = Column(String(255), nullable=False)  # Hashed
    rol = Column(String(20), default="cliente")  # cliente, admin
    clienteId = Column(Integer, ForeignKey("clientes.id"), nullable=True)
    nombre = Column(String(100), nullable=False)
    apellido = Column(String(100), nullable=False)
    fechaCreacion = Column(DateTime, default=datetime.utcnow)
    activo = Column(Boolean, default=True)
    
    # Relación
    cliente = relationship("Cliente", back_populates="usuarios")
    
    def to_dict(self, include_password=False):
        data = {
            "id": self.id,
            "username": self.username,
            "email": self.email,
            "rol": self.rol,
            "clienteId": self.clienteId,
            "nombre": self.nombre,
            "apellido": self.apellido,
            "fechaCreacion": self.fechaCreacion.isoformat() if self.fechaCreacion else None,
            "activo": self.activo
        }
        if include_password:
            data["password"] = self.password
        return data


class Pedido(Base):
    """Modelo de Pedido"""
    __tablename__ = "pedidos"
    
    id = Column(Integer, primary_key=True, index=True)
    clienteId = Column(Integer, ForeignKey("clientes.id"), nullable=False)
    items = Column(Text, nullable=False)  # JSON string
    subtotal = Column(Float, nullable=False)
    descuento = Column(Float, default=0)
    impuestos = Column(Float, default=0)
    envio = Column(Float, default=0)
    total = Column(Float, nullable=False)
    estado = Column(String(50), default="pendiente")  # pendiente, procesando, enviado, entregado, cancelado
    metodoPago = Column(String(50), nullable=False)
    direccionEnvio = Column(Text, nullable=False)
    fechaCreacion = Column(DateTime, default=datetime.utcnow)
    fechaActualizacion = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    notas = Column(Text, nullable=True)
    
    # Relación
    cliente = relationship("Cliente", back_populates="pedidos")
    
    def to_dict(self):
        return {
            "id": self.id,
            "clienteId": self.clienteId,
            "clienteNombre": f"{self.cliente.nombre} {self.cliente.apellido}" if self.cliente else None,
            "items": self.items,
            "subtotal": self.subtotal,
            "descuento": self.descuento,
            "impuestos": self.impuestos,
            "envio": self.envio,
            "total": self.total,
            "estado": self.estado,
            "metodoPago": self.metodoPago,
            "direccionEnvio": self.direccionEnvio,
            "fechaCreacion": self.fechaCreacion.isoformat() if self.fechaCreacion else None,
            "fechaActualizacion": self.fechaActualizacion.isoformat() if self.fechaActualizacion else None,
            "notas": self.notas
        }


class Resena(Base):
    """Modelo de Reseña/Calificación de Producto"""
    __tablename__ = "resenas"
    
    id = Column(Integer, primary_key=True, index=True)
    productoId = Column(Integer, ForeignKey("productos.id"), nullable=False)
    usuarioId = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    pedidoId = Column(Integer, ForeignKey("pedidos.id"), nullable=True)
    calificacion = Column(Integer, nullable=False)  # 1-5 estrellas
    comentario = Column(Text, nullable=True)
    fechaCreacion = Column(DateTime, default=datetime.utcnow)
    
    # Relaciones
    producto = relationship("Producto")
    usuario = relationship("Usuario")
    pedido = relationship("Pedido")
    
    def to_dict(self):
        return {
            "id": self.id,
            "productoId": self.productoId,
            "productoNombre": self.producto.nombre if self.producto else None,
            "productoImagen": self.producto.imagen if self.producto else None,
            "usuarioId": self.usuarioId,
            "usuarioNombre": f"{self.usuario.nombre} {self.usuario.apellido}" if self.usuario else None,
            "usuarioUsername": self.usuario.username if self.usuario else None,
            "pedidoId": self.pedidoId,
            "calificacion": self.calificacion,
            "comentario": self.comentario,
            "fechaCreacion": self.fechaCreacion.isoformat() if self.fechaCreacion else None
        }
