import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  //al cargar la pagina, revisamos si hay una sesión guardada
  useEffect(() => {
    const storedUser = localStorage.getItem('usuario_sesion');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  //funcion para iniciar sesion
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('usuario_sesion', JSON.stringify(userData));
  };

  //para cerrar sesión
  const logout = () => {
    setUser(null);
    localStorage.removeItem('usuario_sesion');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};