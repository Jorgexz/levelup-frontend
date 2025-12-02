import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Alert, Card } from "react-bootstrap";

function Contact() {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });
  const [errors, setErrors] = useState({});
  const [estado, setEstado] = useState({ type: "", msg: "" });

  //logica de validacion
  const validate = (values) => {
    const e = {};
    if (!values.nombre.trim()) e.nombre = "El nombre es obligatorio.";
    
    if (!values.email.trim()) {
      e.email = "El email es obligatorio.";
    } else {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(values.email)) e.email = "Ingresa un email válido.";
    }

    if (!values.mensaje.trim()) {
      e.mensaje = "El mensaje es obligatorio.";
    } else if (values.mensaje.trim().length < 10) {
      e.mensaje = "El mensaje debe tener al menos 10 caracteres.";
    }
    return e;
  };

  const handleChange = (ev) => {
    const { name, value } = ev.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const v = validate(form);
    setErrors(v);

    if (Object.keys(v).length > 0) {
      setEstado({ type: "warning", msg: "Por favor corrige los errores antes de enviar." });
      return;
    }

    console.log("Enviando:", form);
    setEstado({ type: "success", msg: "¡Mensaje enviado con éxito! Te contactaremos pronto." });
    setForm({ nombre: "", email: "", mensaje: "" });
    
    setTimeout(() => setEstado({ type: "", msg: "" }), 3000);
  };

  return (
    <Container className="my-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold mb-3 text-white">Contáctanos</h1>
        <div style={{ width: '60px', height: '4px', backgroundColor: '#06b6d4', margin: '0 auto' }}></div>
        
        {/* TEXTO BLANCO BRILLANTE */}
        <p className="text-white mt-4 fs-5" style={{ opacity: 0.9 }}>
          Estamos aquí para ayudarte con tu setup.
        </p>
      </div>

      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          {/* TARJETA TRANSPARENTE (Estilo About) */}
          <Card className="border-0 bg-transparent">
            <Card.Body className="p-0">
              
              {estado.msg && <Alert variant={estado.type} className="text-center">{estado.msg}</Alert>}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-4">
                  <Form.Label className="text-white fw-bold">Nombre Completo</Form.Label>
                  <Form.Control
                    type="text"
                    name="nombre"
                    value={form.nombre}
                    onChange={handleChange}
                    isInvalid={!!errors.nombre}
                    placeholder="Ej: Juan Pérez"
                    className="text-white"
                    style={{ 
                      backgroundColor: 'rgba(255,255,255,0.05)', 
                      border: '1px solid #334155',
                      padding: '12px'
                    }}
                  />
                  <Form.Control.Feedback type="invalid">{errors.nombre}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="text-white fw-bold">Correo Electrónico</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    isInvalid={!!errors.email}
                    placeholder="tucorreo@ejemplo.com"
                    className="text-white"
                    style={{ 
                      backgroundColor: 'rgba(255,255,255,0.05)', 
                      border: '1px solid #334155',
                      padding: '12px'
                    }}
                  />
                  <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="text-white fw-bold">Mensaje</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    name="mensaje"
                    value={form.mensaje}
                    onChange={handleChange}
                    isInvalid={!!errors.mensaje}
                    placeholder="¿En qué podemos ayudarte?"
                    className="text-white"
                    style={{ 
                      backgroundColor: 'rgba(255,255,255,0.05)', 
                      border: '1px solid #334155',
                      padding: '12px'
                    }}
                  />
                  <Form.Control.Feedback type="invalid">{errors.mensaje}</Form.Control.Feedback>
                </Form.Group>

                <div className="d-grid gap-2 mt-5">
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="fw-bold text-uppercase" 
                    style={{ 
                        background: 'linear-gradient(135deg, #06b6d4, #0891b2)',
                        border: 'none',
                        letterSpacing: '1px'
                    }}
                  >
                    Enviar Mensaje
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>

          <div className="text-center mt-5 pt-4" style={{ borderTop: '1px solid #334155' }}>
            <h5 className="text-white mb-3">¿Necesitas respuesta inmediata?</h5>
            <Button 
              href="https://wa.me/56911111111" 
              target="_blank" 
              variant="outline-light"
              className="d-inline-flex align-items-center gap-2 px-4 py-2 text-white"
              style={{ borderColor: '#334155', transition: 'all 0.3s ease' }}
            >
              <i className="fab fa-whatsapp fa-lg text-success"></i> Hablar por WhatsApp
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Contact;