import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <Container className="my-5">

      {/* BANNER PRINCIPAL */}
      <section className="banner-principal">
        <div className="banner-content">
          <h1 className="display-4 fw-bold mb-3 text-white">¡EXPLORA, JUEGA Y GANA!</h1>
          
          { }
          <p className="text-white mb-4 fs-5" style={{ maxWidth: '800px', margin: '0 auto' }}>
            Conviértete en el héroe de tu propia historia y únete a nuestra comunidad de jugadores.
          </p>
          
          <Button as={Link} to="/catalog" variant="primary" size="lg" className="px-5 mt-2">
            Ver Catálogo
          </Button>
        </div>
      </section>

      {/*CATEGORÍAS*/}
      <h2 className="text-center mb-4 text-uppercase fw-bold" style={{ color: 'var(--cyan-primary)' }}>
        Categorías Destacadas
      </h2>
      
      <Row className="g-4">
        {/*Consolas */}
        <Col md={4}>
          <Card as={Link} to="/catalog" className="text-decoration-none h-100 border-0">
            <div style={{ height: '220px', overflow: 'hidden' }}>
              <Card.Img variant="top" src="https://i.imgur.com/8OEcq91.png" alt="Consolas" style={{ height: '100%', objectFit: 'cover' }} />
            </div>
            <Card.Body className="text-center bg-dark">
              <Card.Title className="fw-bold text-white">CONSOLAS</Card.Title>
              <Card.Text className="text-muted small">La potencia de la nueva generación</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        {/* Accesorios */}
        <Col md={4}>
          <Card as={Link} to="/catalog" className="text-decoration-none h-100 border-0">
            <div style={{ height: '220px', overflow: 'hidden' }}>
              <Card.Img variant="top" src="https://i.imgur.com/xCh740O.jpeg" alt="Accesorios" style={{ height: '100%', objectFit: 'cover' }} />
            </div>
            <Card.Body className="text-center bg-dark">
              <Card.Title className="fw-bold text-white">ACCESORIOS</Card.Title>
              <Card.Text className="text-muted small">Teclados, Mouse y Headsets</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        {/* PC Gamers */}
        <Col md={4}>
          <Card as={Link} to="/catalog" className="text-decoration-none h-100 border-0">
            <div style={{ height: '220px', overflow: 'hidden' }}>
              <Card.Img variant="top" src="https://i.imgur.com/QplU1eH.png" alt="PC Gamer" style={{ height: '100%', objectFit: 'cover' }} />
            </div>
            <Card.Body className="text-center bg-dark">
              <Card.Title className="fw-bold text-white">PC GAMERS</Card.Title>
              <Card.Text className="text-muted small">Rendimiento extremo</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

    </Container>
  );
}

export default Home;