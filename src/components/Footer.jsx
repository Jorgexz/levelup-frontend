import React from 'react';
import { Container, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-5 mt-5 text-center">
      <Container>
        
        {/*  */}
        <Nav className="justify-content-center mb-3">
          <Nav.Link as={Link} to="/about" className="text-white fw-bold px-3" style={{ letterSpacing: '1px', fontSize: '1.1rem' }}>
            QUIENES SOMOS
          </Nav.Link>
        </Nav>

        {/* */}
        <div className="text-white small opacity-75">
          &copy; {currentYear} Level-Up Gamer. Todos los derechos reservados.
        </div>
        
      </Container>
    </footer>
  );
}

export default Footer;