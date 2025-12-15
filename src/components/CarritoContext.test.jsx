import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { CarritoProvider, useCarrito } from './CarritoContext';
import { describe, it, expect } from 'vitest';

// Componente dummy para consumir el contexto y probarlo
const TestComponent = () => {
  const { items, agregarItem, vaciarCarrito, getPrecioTotal } = useCarrito();
  return (
    <div>
      <span data-testid="count">{items.length}</span>
      <span data-testid="total">{getPrecioTotal()}</span>
      <button onClick={() => agregarItem({ id: 1, price: 1000 })}>Agregar</button>
      <button onClick={vaciarCarrito}>Vaciar</button>
    </div>
  );
};

describe('CarritoContext (Pruebas de Gestión de Estado)', () => {

  // Estado Inicial
  it('Inicia con el estado vacío (0 productos)', () => {
    render(
      <CarritoProvider>
        <TestComponent />
      </CarritoProvider>
    );
    expect(screen.getByTestId('count').textContent).toBe('0');
  });

  //Test de Gestión del Estado (Modificacion)
  it('Actualiza el estado al agregar un item y calcula el total', async () => {
    render(
      <CarritoProvider>
        <TestComponent />
      </CarritoProvider>
    );

    const btnAgregar = screen.getByText('Agregar');

    // Simulamos acción que modifica el estado
    await act(async () => {
      btnAgregar.click();
    });

    // Verificamos cambio de estado
    expect(screen.getByTestId('count').textContent).toBe('1');
    expect(screen.getByTestId('total').textContent).toBe('1000');
  });

  //Test de Gestión del Estado (Reset)
  it('Limpia el estado al vaciar el carrito', async () => {
    render(<CarritoProvider><TestComponent /></CarritoProvider>);
    const btnAgregar = screen.getByText('Agregar');
    const btnVaciar = screen.getByText('Vaciar');

    await act(async () => btnAgregar.click()); // Agrega
    expect(screen.getByTestId('count').textContent).toBe('1');

    await act(async () => btnVaciar.click()); // Vacia
    expect(screen.getByTestId('count').textContent).toBe('0');
  });
});