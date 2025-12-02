import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CarritoProvider } from './CarritoContext';
import { AuthProvider } from './AuthContext';
import Header from './Header';
import { vi, describe, it, expect } from 'vitest';


const renderHeader = (userValue) => {
  return render(
    <MemoryRouter>
      {/* Simulamos el AuthContext.Provider manualmente */}
      <AuthContextMock value={userValue}>
        <CarritoProvider>
          <Header />
        </CarritoProvider>
      </AuthContextMock>
    </MemoryRouter>
  );
};

//mock del context de autenticacion
import { createContext } from 'react';
const AuthContext = createContext();
const AuthContextMock = ({ children, value }) => (
  <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
);


vi.mock('./AuthContext', async () => {
  const actual = await vi.importActual('./AuthContext');
  return {
    ...actual,
    useAuth: () => React.useContext(AuthContext), 
  };
});

describe('Header Component', () => {
  it('debe mostrar el botón "Iniciar Sesión" cuando no hay usuario', () => {
    renderHeader({ user: null, logout: vi.fn() });
    expect(screen.getByText('Iniciar Sesión')).toBeInTheDocument();
  });

  it('debe mostrar "Hola, [Nombre]" cuando hay usuario logueado', () => {
    const mockUser = { nombre: 'GamerPro', rol: 'CLIENTE' };
    renderHeader({ user: mockUser, logout: vi.fn() });
    expect(screen.getByText('GamerPro')).toBeInTheDocument();
    expect(screen.getByText('Hola,')).toBeInTheDocument();
  });

  it('debe mostrar "Panel Admin" SOLO si es ADMIN', () => {
    const adminUser = { nombre: 'Admin', rol: 'ADMIN' };
    renderHeader({ user: adminUser, logout: vi.fn() });
    expect(screen.getByText('Panel Admin')).toBeInTheDocument();
  });
});