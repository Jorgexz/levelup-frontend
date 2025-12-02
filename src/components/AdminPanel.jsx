import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Table, Row, Col, Alert, Card } from 'react-bootstrap';
import ProductoService from '../services/ProductoService';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';

function AdminPanel() {
  const [productos, setProductos] = useState([]);
  
  // Estado del formulario
  const [productoForm, setProductoForm] = useState({ 
    nombre: '', precio: '', imagen: '', descripcion: '' 
  });
  
  // Estado para controlar si estamos editando
  const [modoEdicion, setModoEdicion] = useState(false);
  const [idEditar, setIdEditar] = useState(null);

  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' }); // tipo: 'success' o 'danger'
  
  const { user } = useAuth();
  const navigate = useNavigate();

  // Cargar productos
  const cargarProductos = () => {
    ProductoService.obtenerProductos()
      .then(res => setProductos(res.data))
      .catch(err => setMensaje({ texto: 'Error al cargar productos', tipo: 'danger' }));
  };

  useEffect(() => {
    // si no es admin, fuera
    if (!user || user.rol !== 'ADMIN') {
      navigate('/');
    }
    cargarProductos();
  }, [user, navigate]);

  //funcion para manejar cambios en los inputs
  const handleChange = (e) => {
    setProductoForm({ ...productoForm, [e.target.name]: e.target.value });
  };

  //funcion para cargar los datos en el formulario al dar clic en editar
  const handleEditarClick = (producto) => {
    setModoEdicion(true);
    setIdEditar(producto.id);
    setProductoForm({
      nombre: producto.nombre,
      precio: producto.precio,
      imagen: producto.imagen,
      descripcion: producto.descripcion
    });
    setMensaje({ texto: '✏️ Modo Edición Activado', tipo: 'info' });
    // Scroll suave hacia arriba para ver el formulario
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Función para cancelar la edición
  const handleCancelarEdicion = () => {
    setModoEdicion(false);
    setIdEditar(null);
    setProductoForm({ nombre: '', precio: '', imagen: '', descripcion: '' });
    setMensaje({ texto: '', tipo: '' });
  };

  // GUARDAR (sirve para crear o actualizar)
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    //validacion basica de precio
    if (productoForm.precio <= 0) {
        setMensaje({ texto: '⚠️ El precio debe ser mayor a 0', tipo: 'warning' });
        return;
    }

    try {
      if (modoEdicion) {
        // ACTUALIZAR (UPDATE)
        await ProductoService.actualizarProducto(idEditar, productoForm);
        setMensaje({ texto: '✅ Producto actualizado correctamente', tipo: 'success' });
        handleCancelarEdicion(); // Limpiamos y salimos del modo edición
      } else {
        // CREAR (CREATE)
        await ProductoService.crearProducto(productoForm);
        setMensaje({ texto: '✅ Producto creado exitosamente', tipo: 'success' });
        setProductoForm({ nombre: '', precio: '', imagen: '', descripcion: '' }); // Solo limpiamos campos
      }
      cargarProductos(); // Recargamos la tabla
    } catch (error) {
      console.error(error);
      setMensaje({ texto: 'Error al guardar el producto', tipo: 'danger' });
    }
  };

  // ELIMINAR (DELETE)
  const handleEliminar = async (id) => {
    if (window.confirm('¿Seguro que quieres borrar este producto? Esta acción no se puede deshacer.')) {
      try {
        await ProductoService.eliminarProducto(id);
        setMensaje({ texto: 'Producto eliminado', tipo: 'warning' });
        cargarProductos();
      } catch (error) {
        setMensaje({ texto: 'Error al eliminar', tipo: 'danger' });
      }
    }
  };

  return (
    <Container className="my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-white text-uppercase" style={{ borderBottom: '2px solid #0d6efd' }}>
            <i className="fas fa-cogs me-2"></i> Panel de Administración
        </h2>
        <Button variant="outline-light" onClick={() => navigate('/catalog')}>
            Ver Catálogo Público
        </Button>
      </div>
      
      {mensaje.texto && (
        <Alert variant={mensaje.tipo} onClose={() => setMensaje({ texto: '', tipo: '' })} dismissible>
          {mensaje.texto}
        </Alert>
      )}

      <Row>
        {/* FORMULARIO */}
        <Col lg={4} className="mb-4">
          <Card className={`border-0 shadow-lg ${modoEdicion ? 'bg-secondary text-white' : 'bg-dark text-white'}`}>
            <Card.Header className="border-bottom border-secondary">
                <h5 className="m-0">
                    {modoEdicion ? <><i className="fas fa-edit me-2"></i>Editando Producto</> : <><i className="fas fa-plus-circle me-2"></i>Nuevo Producto</>}
                </h5>
            </Card.Header>
            <Card.Body>
                <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>Nombre del Producto</Form.Label>
                    <Form.Control 
                        type="text" name="nombre" required 
                        placeholder="Ej: Teclado Mecánico"
                        value={productoForm.nombre} onChange={handleChange}
                        className="bg-dark text-white border-secondary"
                    />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Precio (CLP)</Form.Label>
                    <Form.Control 
                        type="number" name="precio" required 
                        placeholder="Ej: 59990"
                        value={productoForm.precio} onChange={handleChange}
                        className="bg-dark text-white border-secondary"
                    />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>URL de Imagen</Form.Label>
                    <Form.Control 
                        type="text" name="imagen" 
                        placeholder="/assets/ejemplo.png"
                        value={productoForm.imagen} onChange={handleChange}
                        className="bg-dark text-white border-secondary"
                    />
                    {productoForm.imagen && (
                        <div className="mt-2 text-center">
                            <small className="text-muted">Vista previa:</small><br/>
                            <img src={productoForm.imagen} alt="Preview" style={{maxHeight: '80px', objectFit: 'contain'}} />
                        </div>
                    )}
                </Form.Group>
                <Form.Group className="mb-4">
                    <Form.Label>Descripción</Form.Label>
                    <Form.Control 
                        as="textarea" name="descripcion" rows={3}
                        placeholder="Detalles del producto..."
                        value={productoForm.descripcion} onChange={handleChange}
                        className="bg-dark text-white border-secondary"
                    />
                </Form.Group>
                
                <div className="d-grid gap-2">
                    <Button variant={modoEdicion ? "warning" : "success"} type="submit" className="fw-bold">
                    {modoEdicion ? 'Actualizar Cambios' : 'Guardar Producto'}
                    </Button>
                    
                    {modoEdicion && (
                    <Button variant="outline-light" onClick={handleCancelarEdicion}>
                        Cancelar Edición
                    </Button>
                    )}
                </div>
                </Form>
            </Card.Body>
          </Card>
        </Col>

        {/* COLUMNA DERECHA: TABLA */}
        <Col lg={8}>
          <Card className="bg-dark text-white border-0 shadow">
            <Card.Header className="border-bottom border-secondary d-flex justify-content-between align-items-center">
                <h5 className="m-0"><i className="fas fa-list me-2"></i>Inventario Actual</h5>
                <span className="badge bg-primary">{productos.length} Productos</span>
            </Card.Header>
            <Card.Body className="p-0">
                <div className="table-responsive">
                    <Table striped bordered hover variant="dark" className="m-0 align-middle">
                    <thead>
                        <tr>
                        <th className="text-center">IMG</th>
                        <th>Nombre</th>
                        <th>Precio</th>
                        <th className="text-center">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productos.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="text-center py-4 text-muted">
                                    No hay productos registrados.
                                </td>
                            </tr>
                        ) : (
                            productos.map((prod) => (
                            <tr key={prod.id}>
                                <td className="text-center" style={{width: '80px'}}>
                                    <img src={prod.imagen} alt="icon" style={{width: '40px', height: '40px', objectFit: 'contain'}} />
                                </td>
                                <td>
                                    <strong>{prod.nombre}</strong><br/>
                                    <small className="text-muted text-truncate" style={{maxWidth: '200px', display: 'inline-block'}}>
                                        {prod.descripcion}
                                    </small>
                                </td>
                                <td>${prod.precio.toLocaleString('es-CL')}</td>
                                <td className="text-center" style={{width: '180px'}}>
                                <Button 
                                    variant="outline-info" size="sm" className="me-2" 
                                    onClick={() => handleEditarClick(prod)}
                                    title="Editar"
                                >
                                    <i className="fas fa-edit"></i>
                                </Button>
                                <Button 
                                    variant="outline-danger" size="sm" 
                                    onClick={() => handleEliminar(prod.id)}
                                    title="Eliminar"
                                >
                                    <i className="fas fa-trash-alt"></i>
                                </Button>
                                </td>
                            </tr>
                            ))
                        )}
                    </tbody>
                    </Table>
                </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default AdminPanel;