import React, { useState } from 'react';
import { Container, Form, Button, Alert, Card } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from './AuthContext.jsx';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false); 
  
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('/api/auth/login', {
        email: email,
        password: password
      });

      if (response.data) {
        login(response.data);
        setTimeout(() => {
            navigate('/'); 
        }, 500);
      } else {
        setError('Credenciales incorrectas. Intenta de nuevo.');
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      setError('Error de conexión con el servidor.');
      setLoading(false);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <Card className="bg-dark text-white border-secondary shadow-lg" style={{ width: '100%', maxWidth: '400px' }}>
        <Card.Body className="p-5">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-uppercase" style={{ color: '#0d6efd' }}>Level-Up Login</h2>
            <p className="text-muted small">Ingresa a tu cuenta para gestionar el imperio.</p>
          </div>

          {error && <Alert variant="danger" className="text-center">{error}</Alert>}
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-4">
              <Form.Label>Correo Electrónico</Form.Label>
              <Form.Control 
                type="email" 
                placeholder="ej: admin@test.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-secondary text-white border-0"
                style={{ height: '50px' }}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control 
                type="password" 
                placeholder="••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-secondary text-white border-0"
                style={{ height: '50px' }}
              />
            </Form.Group>

            <Button 
                variant="primary" 
                type="submit" 
                className="w-100 py-2 fw-bold glow-button"
                disabled={loading} 
            >
              {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Autenticando...
                  </>
              ) : (
                  'INGRESAR'
              )}
            </Button>
          </Form>

          <div className="text-center mt-4">
            <small className="text-white">
              ¿Eres nuevo? <Link to="/registro" className="text-info fw-bold text-decoration-none">Créate una cuenta</Link>
            </small>
          </div>
          
          <div className="text-center mt-2">
            <small className="text-muted">
              ¿Olvidaste tu contraseña? <a href="#" className="text-secondary text-decoration-none">Recuperar</a>
            </small>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Login;