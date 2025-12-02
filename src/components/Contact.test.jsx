import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event'; // Herramienta más realista que fireEvent
import Contact from './Contact';
import { describe, it, expect } from 'vitest';

describe('Componente: Contact', () => {
  
  
  it('debe mostrar errores si se intenta enviar el formulario vacío', async () => {
    // 1. Configurar el usuario simulado
    const user = userEvent.setup();
    render(<Contact />);
    
    const btnEnviar = screen.getByRole('button', { name: /enviar mensaje/i });
    
    
    await user.click(btnEnviar);

    //esperamos errores
    await waitFor(() => {
      expect(screen.getByText(/Por favor corrige los errores/i)).toBeInTheDocument();
      expect(screen.getByText(/El nombre es obligatorio/i)).toBeInTheDocument();
    });
  });

 

  //Flujo Exitoso
  it('debe mostrar éxito cuando todo es correcto', async () => {
    const user = userEvent.setup();
    render(<Contact />);
    
    //Llenamos todo el formulario
    const nombreInput = screen.getByPlaceholderText(/Juan Pérez/i);
    const emailInput = screen.getByPlaceholderText(/tucorreo@ejemplo.com/i);
    const mensajeInput = screen.getByPlaceholderText(/¿En qué podemos ayudarte?/i);
    const btnEnviar = screen.getByRole('button', { name: /enviar mensaje/i });

    await user.type(nombreInput, 'Usuario Test');
    await user.type(emailInput, 'test@valido.com');
    await user.type(mensajeInput, 'Este es un mensaje de prueba con más de 10 caracteres.');

    //Enviamos
    await user.click(btnEnviar);

    //esperamos el mensaje de exito
    await waitFor(() => {
      expect(screen.getByText(/¡Mensaje enviado con éxito!/i)).toBeInTheDocument();
    });
  });

});