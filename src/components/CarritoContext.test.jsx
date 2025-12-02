import React from 'react'; 
import { render, screen, act } from '@testing-library/react';
import { CarritoProvider, useCarrito } from './CarritoContext';
import { describe, it, expect } from 'vitest';

//componente para probar el contexto
const TestComponent = () => {
  const { items, agregarItem, eliminarItem, vaciarCarrito, totalItems, getPrecioTotal } = useCarrito();
  return (
    <div>
      <span data-testid="total-items">{totalItems}</span>
      <span data-testid="precio-total">{getPrecioTotal()}</span>
      <button onClick={() => agregarItem({ id: 1, name: 'Prod 1', price: 1000, img: 'img.png' })}>Agregar</button>
      <button onClick={() => eliminarItem(1)}>Eliminar</button>
      <button onClick={vaciarCarrito}>Vaciar</button>
    </div>
  );
};

describe('CarritoContext', () => {
  it('debe iniciar con el carrito vacío', () => {
    render(<CarritoProvider><TestComponent /></CarritoProvider>);
    expect(screen.getByTestId('total-items').textContent).toBe('0');
  });

  it('debe sumar items y calcular el precio correctamente', async () => {
    render(<CarritoProvider><TestComponent /></CarritoProvider>);
    
    const btnAgregar = screen.getByText('Agregar');
    
    // Agregamos 1 producto
    await act(async () => btnAgregar.click());
    expect(screen.getByTestId('total-items').textContent).toBe('1');
    expect(screen.getByTestId('precio-total').textContent).toBe('1000');

    // Agregamos otro igual (debería sumar cantidad)
    await act(async () => btnAgregar.click());
    expect(screen.getByTestId('total-items').textContent).toBe('2');
    expect(screen.getByTestId('precio-total').textContent).toBe('2000');
  });

  it('debe vaciar el carrito correctamente', async () => {
    render(<CarritoProvider><TestComponent /></CarritoProvider>);
    const btnAgregar = screen.getByText('Agregar');
    const btnVaciar = screen.getByText('Vaciar');

    await act(async () => btnAgregar.click());
    expect(screen.getByTestId('total-items').textContent).toBe('1');

    await act(async () => btnVaciar.click());
    expect(screen.getByTestId('total-items').textContent).toBe('0');
  });
});