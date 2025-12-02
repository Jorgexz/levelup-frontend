import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import Catalog from './Catalog';
import { CarritoProvider } from './CarritoContext';
import { vi, describe, it, expect } from 'vitest';
import ProductoService from '../services/ProductoService';

//mockeamos el servicio: engañamos al componente para que no llame al backend real
vi.mock('../services/ProductoService');

const productosMock = [
  { id: 1, nombre: 'Mouse Test', precio: 50000, imagen: '/img1.png', descripcion: 'Desc 1' },
  { id: 2, nombre: 'Teclado Test', precio: 100000, imagen: '/img2.png', descripcion: 'Desc 2' }
];

describe('Catalog Component', () => {
  it('debe mostrar "Cargando..." inicialmente', () => {
    //simulamos una orden pendiente
    ProductoService.obtenerProductos.mockReturnValue(new Promise(() => {}));
    render(<CarritoProvider><Catalog /></CarritoProvider>);
    expect(screen.getByText(/Cargando productos.../i)).toBeInTheDocument();
  });

  it('debe renderizar los productos que vienen de la "API"', async () => {
    //simulamos respuesta exitosa
    ProductoService.obtenerProductos.mockResolvedValue({ data: productosMock });

    render(<CarritoProvider><Catalog /></CarritoProvider>);

    //esperamos a que desaparezca el mensaje de carga y aparezcan los productos
    await waitFor(() => {
      expect(screen.getByText('Mouse Test')).toBeInTheDocument();
      expect(screen.getByText('Teclado Test')).toBeInTheDocument();
    });
  });
});