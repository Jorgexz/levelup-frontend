import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Modal } from 'react-bootstrap';
import { useCarrito } from './CarritoContext.jsx';
import ProductoService from '../services/ProductoService'; 

function Catalog() {
  const { agregarItem } = useCarrito();
  const [showDetails, setShowDetails] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Estado para guardar los productos (viene vacío al inicio)
  const [productos, setProductos] = useState([]);

  // Cargar productos desde el Backend al iniciar
  useEffect(() => {
    ProductoService.obtenerProductos()
      .then((response) => {
        setProductos(response.data);
        console.log("Datos cargados desde Java:", response.data);
      })
      .catch((error) => {
        console.error("Error conectando con el Backend:", error);
      });
  }, []);

  const handleShowDetails = (producto) => {
    setSelectedProduct(producto);
    setShowDetails(true);
  };

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4 section-title text-white">Catálogo de Productos</h2>
      
      {/* Mensaje de carga si la lista está vacía */}
      {productos.length === 0 && (
        <div className="text-center text-white">
          <p>Cargando productos...</p>
          <small>Si tarda mucho, verifica que el Backend esté encendido.</small>
        </div>
      )}

      <Row>
        {productos.map((producto) => (
          <Col key={producto.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <Card className="h-100 shadow-sm border-0 product-card" style={{ backgroundColor: '#0f172a' }}> {}
              
              {/* Contenedor de imagen */}
              <div style={{ height: '200px', overflow: 'hidden', padding: '10px' }}>
                <Card.Img 
                  variant="top" 
                  src={producto.imagen || 'https://via.placeholder.com/300'} 
                  alt={producto.nombre}
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>

              <Card.Body className="d-flex flex-column">
                {}
                <Card.Title className="text-white fw-bold">
                  {producto.nombre}
                </Card.Title>
                
                {}
                <Card.Text className="flex-grow-1 text-white-50" style={{ fontSize: '0.9rem' }}>
                  {producto.descripcion ? 
                    (producto.descripcion.length > 50 ? producto.descripcion.substring(0, 50) + "..." : producto.descripcion) 
                    : "Sin descripción"}
                </Card.Text>
                
                {}
                <h5 className="mb-3 text-white">
                  ${producto.precio.toLocaleString('es-CL')} CLP
                </h5>
                
                {/* BOTÓN VER DETALLE */}
                <Button 
                  variant="outline-info" 
                  className="mt-auto w-100 fw-bold"
                  onClick={() => handleShowDetails(producto)}
                >
                  Ver Detalle
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Modal de Detalles del Producto */}
      <Modal show={showDetails} onHide={() => setShowDetails(false)} centered>
        {selectedProduct && (
          <>
            <Modal.Header closeButton className="bg-dark text-white border-secondary">
              <Modal.Title>{selectedProduct.nombre}</Modal.Title>
            </Modal.Header>
            <Modal.Body className="bg-dark text-white">
              <img 
                src={selectedProduct.imagen} 
                className="img-fluid mb-3" 
                alt={selectedProduct.nombre}
                style={{ maxHeight: '300px', width: '100%', objectFit: 'contain', backgroundColor: '#fff', borderRadius: '8px' }}
              />
              <p><strong>ID:</strong> {selectedProduct.id}</p>
              <h4 className="text-info">${selectedProduct.precio.toLocaleString('es-CL')} CLP</h4>
              <p><strong>Descripción:</strong> {selectedProduct.descripcion}</p>
            </Modal.Body>
            <Modal.Footer className="bg-dark border-secondary">
              <Button variant="secondary" onClick={() => setShowDetails(false)}>
                Cerrar
              </Button>
              <Button 
                variant="success" 
                onClick={() => {
                  agregarItem({
                    id: selectedProduct.id,
                    name: selectedProduct.nombre,
                    price: selectedProduct.precio,
                    img: selectedProduct.imagen
                  });
                  setShowDetails(false);
                }}
              >
                Agregar al Carrito
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </Container>
  );
}

export default Catalog;