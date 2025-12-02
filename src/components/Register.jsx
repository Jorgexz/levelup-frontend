import React, { useState } from 'react';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Register() {
  const [usuario, setUsuario] = useState({
    nombre: '',
    email: '',
    password: ''
  });
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUsuario({ ...usuario, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (usuario.password.length < 4) {
        setMensaje({ texto: 'La contraseña debe tener al menos 4 caracteres', tipo: 'warning' });
        return;
    }

    try {
      
      await axios.post('/api/auth/registro', usuario);
      
      setMensaje({ texto: '¡Cuenta creada con éxito! Redirigiendo...', tipo: 'success' });
      setTimeout(() => {
        navigate('/login');
      }, 1500);

    } catch (error) {
      console.error(error);
      setMensaje({ texto: 'Error al registrar. El correo podría estar usado.', tipo: 'danger' });
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center py-5" style={{ minHeight: '80vh' }}>
      <Card className="bg-dark text-white border-secondary shadow-lg" style={{ width: '100%', maxWidth: '500px' }}>
        <Card.Body className="p-5">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-uppercase" style={{ color: '#0d6efd' }}>Crear Cuenta</h2>
            <p className="text-muted small">Únete a la comunidad Level-Up Gamer</p>
          </div>

          {mensaje.texto && <Alert variant={mensaje.tipo} className="text-center">{mensaje.texto}</Alert>}
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Nombre Completo</Form.Label>
              <Form.Control 
                type="text" name="nombre" 
                placeholder="Ej: Juan Pérez"
                value={usuario.nombre} onChange={handleChange}
                required
                className="bg-secondary text-white border-0"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Correo Electrónico</Form.Label>
              <Form.Control 
                type="email" name="email" 
                placeholder="juan@correo.com"
                value={usuario.email} onChange={handleChange}
                required
                className="bg-secondary text-white border-0"
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control 
                type="password" name="password" 
                placeholder="••••••"
                value={usuario.password} onChange={handleChange}
                required
                className="bg-secondary text-white border-0"
              />
              <Form.Text className="text-muted">Mínimo 4 caracteres.</Form.Text>
            </Form.Group>

            <Button variant="success" type="submit" className="w-100 py-2 fw-bold glow-button">
              REGISTRARSE
            </Button>
          </Form>

          <div className="text-center mt-4">
            <small>¿Ya tienes cuenta? <Link to="/login" className="text-info text-decoration-none">Inicia Sesión</Link></small>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Register;