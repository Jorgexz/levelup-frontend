import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CarritoProvider } from './CarritoContext';
import Header from './Header';
import { vi, describe, it, expect } from 'vitest';

// Mock manual del AuthContext para manipular el usuario logueado
import { createContext } from 'react';
const AuthContext = createContext();
const AuthContextMock = ({ children, value }) => (
  <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
);

vi.mock('./AuthContext', async () => {
  const actual = await vi.importActual('./AuthContext');
  return { ...actual, useAuth: () => React.useContext(AuthContext) };
});

const renderHeader = (userValue) => {
  return render(
    <MemoryRouter>
      <AuthContextMock value={userValue}>
        <CarritoProvider>
          <Header />
        </CarritoProvider>
      </AuthContextMock>
    </MemoryRouter>
  );
};

describe('Header Component (Pruebas Condicionales)', () => {

  //Test Renderizado Condicional (Usuario No Logueado)
  it('Muestra botón "Iniciar Sesión" si el usuario es null', () => {
    renderHeader({ user: null, logout: vi.fn() });
    expect(screen.getByText('Iniciar Sesión')).toBeInTheDocument();
    expect(screen.queryByText('Panel Admin')).not.toBeInTheDocument();
  });

  //Test Renderizado Condicional (Usuario Cliente)
  it('Muestra el nombre del usuario pero OCULTA el Panel Admin si es rol CLIENTE', () => {
    const userCliente = { nombre: 'Juan', rol: 'CLIENTE' };
    renderHeader({ user: userCliente, logout: vi.fn() });

    expect(screen.getByText('Juan')).toBeInTheDocument();
    expect(screen.queryByText('Panel Admin')).not.toBeInTheDocument();
  });

  //Test Renderizado Condicional (Usuario Admin)
  it('MUESTRA el botón "Panel Admin" si el usuario es rol ADMIN', () => {
    const userAdmin = { nombre: 'Admin', rol: 'ADMIN' };
    renderHeader({ user: userAdmin, logout: vi.fn() });

    expect(screen.getByText('Panel Admin')).toBeInTheDocument();
  });

  //Test de Pruebas de Eventos (Logout)
  it('Ejecuta la función logout al hacer clic en "Salir"', () => {
    const mockLogout = vi.fn();
    const user = { nombre: 'Juan', rol: 'CLIENTE' };
    
    renderHeader({ user: user, logout: mockLogout });

    const btnSalir = screen.getByText('Salir');
    fireEvent.click(btnSalir);

    expect(mockLogout).toHaveBeenCalledTimes(1);
  });
});