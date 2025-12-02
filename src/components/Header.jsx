import React from 'react';
import { Navbar, Container, Nav, Badge, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useCarrito } from './CarritoContext.jsx';
import { useAuth } from './AuthContext.jsx';

function Header() {
  const { handleShow, totalItems } = useCarrito();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="border-bottom border-secondary">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold text-uppercase" style={{color: '#0d6efd'}}>
          <i className="fas fa-gamepad me-2"></i>Level-Up Gamer
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Inicio</Nav.Link>
            <Nav.Link as={Link} to="/catalog">Catálogo</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contacto</Nav.Link>
          </Nav>
          
          <Nav className="align-items-center">
            {/* CARRITO */}
            <Nav.Link onClick={handleShow} className="me-3 position-relative">
              <i className="fas fa-shopping-cart fa-lg"></i> 
              {totalItems > 0 && (
                <Badge bg="danger" pill className="position-absolute top-0 start-100 translate-middle">
                  {totalItems}
                </Badge>
              )}
            </Nav.Link>

            {/* logica de sesion */}
            {user ? (
              <>
                <Navbar.Text className="me-3 text-white">
                  Hola, <span className="text-info fw-bold">{user.nombre}</span>
                </Navbar.Text>

                { }
                {/* Solo mostramos el boton si el rol es ADMIN */}
                {user.rol === 'ADMIN' && (
                  <Button 
                    as={Link} 
                    to="/admin" 
                    variant="warning" 
                    size="sm" 
                    className="me-2 fw-bold text-dark"
                  >
                    <i className="fas fa-cog me-1"></i> Panel Admin
                  </Button>
                )}
                {/* ------------------------------- */}

                <Button variant="outline-danger" size="sm" onClick={handleLogout}>
                  <i className="fas fa-sign-out-alt me-1"></i> Salir
                </Button>
              </>
            ) : (
              <Button as={Link} to="/login" variant="primary" size="sm" className="fw-bold">
                Iniciar Sesión
              </Button>
            )}
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;