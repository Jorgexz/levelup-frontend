import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

function About() {
  return (
    <Container className="my-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold mb-3 text-white">Nuestra Historia</h1>
        <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--cyan-primary)', margin: '0 auto' }}></div>
      </div>

      <Row className="justify-content-center">
        <Col md={8} lg={7}>
          <Card className="border-0 bg-transparent">
            <Card.Body>
              <h3 className="mb-4" style={{ color: 'var(--cyan-primary)' }}>Historia de Level UP</h3>
              
              <p className="fs-5 text-white">
                Somos <strong>Jorge Alfaro</strong> y <strong>Benjamin Vargas</strong>.
              </p>
              
              {}
              <p className="text-white" style={{ fontSize: '1.1rem', lineHeight: '1.8', opacity: 0.9 }}>
                Iniciamos este proyecto con la ambición de un día ser los pioneros de la venta de tecnología gamer en Chile.
                Lo que partió como una idea entre compañeros de estudio, hoy busca convertirse en el referente para todos aquellos
                que buscan calidad, rendimiento y una estética impecable en sus setups.
              </p>
              
              <p className="text-white" style={{ fontSize: '1.1rem', lineHeight: '1.8', opacity: 0.9 }}>
                En Level-Up Gamer no solo vendemos hardware; entendemos la pasión detrás de cada partida. 
                Nuestro objetivo es acercar la tecnología de punta a los jugadores chilenos, ofreciendo soporte real y productos garantizados.
              </p>

              <div className="mt-5 pt-3 border-top border-secondary text-end">
                <small className="text-info text-uppercase fw-bold" style={{ letterSpacing: '2px' }}>
                  Fundadores de Level-Up Gamer
                </small>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default About;