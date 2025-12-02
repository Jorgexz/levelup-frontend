import React, { useState } from 'react';
import { Modal, Button, ListGroup, Image, Spinner } from 'react-bootstrap';
import { useCarrito } from './CarritoContext.jsx';
import { useAuth } from './AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

function CarritoModal() {
  const { items, eliminarItem, getPrecioTotal, show, handleClose, vaciarCarrito } = useCarrito(); 
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [procesando, setProcesando] = useState(false);
  const [compraExitosa, setCompraExitosa] = useState(false);

  const total = getPrecioTotal().toLocaleString('es-CL');

  const handlePagar = () => {
    if (!user) {
      alert('Debes iniciar sesión para comprar');
      handleClose();
      navigate('/login');
      return;
    }

    setProcesando(true);

    
    setTimeout(() => {
      setProcesando(false);
      setCompraExitosa(true);
      
      
      setTimeout(() => {
        vaciarCarrito(); 
        setCompraExitosa(false);
        handleClose();
        alert(`¡Gracias por tu compra ${user.nombre}! Tu pedido llegará pronto.`);
      }, 2000);
    }, 2000);
  };

  return (
    <Modal show={show} onHide={handleClose} centered className="custom-modal-dark">
      <Modal.Header closeButton className="modal-header-dark">
        <Modal.Title className="text-white"><i className="fas fa-shopping-cart me-2"></i>Mi Carrito</Modal.Title>
      </Modal.Header>
      
      <Modal.Body className="modal-body-dark">
        
        {/* PANTALLA DE ÉXITO */}
        {compraExitosa ? (
          <div className="text-center py-5 text-white">
            <i className="fas fa-check-circle text-success fa-5x mb-3"></i>
            <h3>¡Pago Exitoso!</h3>
            <p>Generando orden de despacho...</p>
          </div>
        ) : (
          /* LISTA DE PRODUCTOS */
          <>
            {items.length === 0 ? (
              <p className="text-center text-muted py-4">Tu carrito está vacío.</p>
            ) : (
              <ListGroup variant="flush">
                {items.map((item) => (
                  <ListGroup.Item key={item.id} className="d-flex justify-content-between align-items-center bg-dark text-white border-secondary">
                    <div className="d-flex align-items-center">
                      <Image src={item.img} style={{ width: '50px', height: '50px', objectFit: 'contain', marginRight: '15px', backgroundColor: '#fff', borderRadius: '5px' }} />
                      <div>
                        <div className="fw-bold">{item.name}</div>
                        <small className="text-info">{item.qty} x ${item.price.toLocaleString('es-CL')}</small>
                      </div>
                    </div>
                    <Button variant="outline-danger" size="sm" onClick={() => eliminarItem(item.id)}>
                      <i className="fas fa-trash"></i>
                    </Button>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            )}
          </>
        )}
      </Modal.Body>

      {/* PIE DEL MODAL */}
      {!compraExitosa && items.length > 0 && (
        <Modal.Footer className="modal-footer-dark d-flex justify-content-between align-items-center">
          <h4 className="text-white m-0 fs-5">Total: <span className="text-success fw-bold">${total}</span></h4>
          <Button 
            variant="success" 
            size="lg" 
            onClick={handlePagar} 
            disabled={procesando}
            className="fw-bold glow-button px-4"
          >
            {procesando ? (
              <><Spinner animation="border" size="sm" className="me-2"/> Procesando...</>
            ) : (
              'Pagar Ahora'
            )}
          </Button>
        </Modal.Footer>
      )}
    </Modal>
  );
}

export default CarritoModal;