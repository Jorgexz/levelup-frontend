import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import Catalog from './Catalog';
import { CarritoProvider } from './CarritoContext';
import { vi, describe, it, expect } from 'vitest';
import ProductoService from '../services/ProductoService';

// Mock del servicio backend
vi.mock('../services/ProductoService');

const productosMock = [
  { id: 1, nombre: 'Mouse Gamer', precio: 50000, imagen: '/img1.png', descripcion: 'Sensor 25k' },
  { id: 2, nombre: 'Teclado Mecánico', precio: 100000, imagen: '/img2.png', descripcion: 'Switch Blue' }
];

describe('Catalog Component (Pruebas de Renderizado y Eventos)', () => {
  
  //Test de Renderizado Correcto (Listas)
  it('Debe renderizar la lista completa de productos traída del servicio', async () => {
    ProductoService.obtenerProductos.mockResolvedValue({ data: productosMock });

    render(
      <CarritoProvider>
        <Catalog />
      </CarritoProvider>
    );

    // Esperamos a que la promesa se resuelva y los productos aparezcan
    await waitFor(() => {
      expect(screen.getByText('Mouse Gamer')).toBeInTheDocument();
      expect(screen.getByText('Teclado Mecánico')).toBeInTheDocument();
    });
  });

  //Test de Renderizado Condicional
  it('Debe mostrar "Cargando productos..." cuando la lista está vacía o cargando', () => {
    ProductoService.obtenerProductos.mockReturnValue(new Promise(() => {})); // Promesa pendiente
    render(
      <CarritoProvider>
        <Catalog />
      </CarritoProvider>
    );
    expect(screen.getByText(/Cargando productos.../i)).toBeInTheDocument();
  });

  //Test de Simulación de Eventos (Abrir Modal)
  it('Debe abrir el modal con detalles al hacer clic en "Ver Detalle"', async () => {
    ProductoService.obtenerProductos.mockResolvedValue({ data: productosMock });
    render(
      <CarritoProvider>
        <Catalog />
      </CarritoProvider>
    );

    await waitFor(() => screen.getByText('Mouse Gamer'));

    // Simulamos el clic en el primer botón de ver detalle
    const botonesDetalle = screen.getAllByText('Ver Detalle');
    fireEvent.click(botonesDetalle[0]);

    // Verificamos que el modal se abrió buscando el texto
    await waitFor(() => {
      const descripciones = screen.getAllByText('Sensor 25k');
      expect(descripciones.length).toBeGreaterThan(0); 
    });
  });
});