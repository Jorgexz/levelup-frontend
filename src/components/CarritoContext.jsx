import React, { createContext, useState, useContext } from 'react';

const CarritoContext = createContext();

export const useCarrito = () => {
  return useContext(CarritoContext);
};

export const CarritoProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [show, setShow] = useState(false);

  //funciones para mostrar/ocultar el modal del carrito
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  //agregar producto (si ya existe, suma cantidad)
  const agregarItem = (producto) => {
    setItems((prev) => {
      const existe = prev.find((i) => i.id === producto.id);
      if (existe) {
        return prev.map((i) => i.id === producto.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...producto, qty: 1 }];
    });
  };

  //eliminar un producto especifico
  const eliminarItem = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  //FUNCION VACIAR CARRITO (Para despues de comprar)
  const vaciarCarrito = () => {
    setItems([]);
  };
  

  // Calcular precio total
  const getPrecioTotal = () => {
    return items.reduce((total, item) => total + (item.price * item.qty), 0);
  };

  return (
    <CarritoContext.Provider value={{ 
        items, 
        agregarItem, 
        eliminarItem, 
        vaciarCarrito, 
        getPrecioTotal, 
        totalItems: items.reduce((acc, i) => acc + i.qty, 0), 
        show, 
        handleShow, 
        handleClose 
    }}>
      {children}
    </CarritoContext.Provider>
  );
};