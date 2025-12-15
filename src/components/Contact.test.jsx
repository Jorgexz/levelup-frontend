import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Contact from './Contact';
import { describe, it, expect } from 'vitest';

describe('Contact Component (Pruebas de Estado y Validaciones)', () => {
  
  //Test de Renderizado Correcto
  it('Debe renderizar el formulario de contacto correctamente', () => {
    render(<Contact />);
    
    // renderiza "Contáctanos"
    expect(screen.getByText('Contáctanos')).toBeInTheDocument();
    
    // renderiza el placeholder "Ej: Juan Pérez"
    expect(screen.getByPlaceholderText('Ej: Juan Pérez')).toBeInTheDocument();
  });

  //Test de Gestión de Estado (State)
  it('Debe actualizar el estado cuando el usuario escribe en los inputs', () => {
    render(<Contact />);
    
    // USamos los placeholders para seleccionar los inputs
    const inputNombre = screen.getByPlaceholderText('Ej: Juan Pérez');
    const inputEmail = screen.getByPlaceholderText('tucorreo@ejemplo.com');

    // Simulamos que el usuario escribe
    fireEvent.change(inputNombre, { target: { value: 'Usuario Test' } });
    fireEvent.change(inputEmail, { target: { value: 'test@correo.com' } });

    // Verificamos que el input cambio
    expect(inputNombre.value).toBe('Usuario Test');
    expect(inputEmail.value).toBe('test@correo.com');
  });

  //Test de Renderizado Condicional (Errores)
  it('Debe mostrar errores de validación si se envía vacío', async () => {
    render(<Contact />);
    
    // Buscamos el botón "Enviar Mensaje"
    const btnEnviar = screen.getByText('Enviar Mensaje');
    fireEvent.click(btnEnviar);

    // Esperamos que aparezca el mensaje de error exacto de nuestra validacion
    await waitFor(() => {
      // Nuestra validación dice: "El nombre es obligatorio."
      expect(screen.getByText('El nombre es obligatorio.')).toBeInTheDocument();
    });
  });
});